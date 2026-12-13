import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { EXTENSION_POR_TIPO } from "./archivos";

type CategoriaBucket = "publico" | "privado";

let clienteR2: S3Client | null = null;

const obtenerCliente = (): S3Client => {
  if (clienteR2) {
    return clienteR2;
  }

  const cuenta = process.env.R2_ACCOUNT_ID;
  const acceso = process.env.R2_ACCESS_KEY_ID;
  const secreto = process.env.R2_SECRET_ACCESS_KEY;

  if (!cuenta || !acceso || !secreto) {
    throw new Error("Faltan las credenciales de R2");
  }

  clienteR2 = new S3Client({
    region: "auto",
    endpoint: `https://${cuenta}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: acceso,
      secretAccessKey: secreto,
    },
  });

  return clienteR2;
};

const obtenerBucket = (categoria: CategoriaBucket): string => {
  const bucket =
    categoria === "publico"
      ? process.env.R2_BUCKET_PUBLICO
      : process.env.R2_BUCKET_PRIVADO;

  if (!bucket) {
    throw new Error("Falta configurar el bucket de R2");
  }

  return bucket;
};

export const generarClave = (opciones: {
  carpeta: string;
  tipo: string;
}): string => {
  const extension = EXTENSION_POR_TIPO[opciones.tipo];

  if (!extension) {
    throw new Error("Tipo de archivo no permitido");
  }

  return `${opciones.carpeta}/${crypto.randomUUID()}.${extension}`;
};

export const crearUrlSubida = async (opciones: {
  clave: string;
  tipo: string;
  bucket: CategoriaBucket;
}): Promise<string> => {
  const comando = new PutObjectCommand({
    Bucket: obtenerBucket(opciones.bucket),
    Key: opciones.clave,
    ContentType: opciones.tipo,
  });

  return getSignedUrl(obtenerCliente(), comando, { expiresIn: 300 });
};

export const crearUrlLectura = async (opciones: {
  clave: string;
  bucket: CategoriaBucket;
}): Promise<string> => {
  const comando = new GetObjectCommand({
    Bucket: obtenerBucket(opciones.bucket),
    Key: opciones.clave,
  });

  return getSignedUrl(obtenerCliente(), comando, { expiresIn: 300 });
};

export const eliminarArchivo = async (opciones: {
  clave: string;
  bucket: CategoriaBucket;
}): Promise<void> => {
  await obtenerCliente().send(
    new DeleteObjectCommand({
      Bucket: obtenerBucket(opciones.bucket),
      Key: opciones.clave,
    }),
  );
};

export const urlPublicaArchivo = (clave: string): string => {
  const base = process.env.R2_URL_PUBLICA;

  if (!base) {
    throw new Error("Falta configurar la URL pública de R2");
  }

  return `${base.replace(/\/$/, "")}/${clave}`;
};
