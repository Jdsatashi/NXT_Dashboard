export default class ENV {
  static GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  static API_SERVER_URL = process.env.NEXT_PUBLIC_API_URL;
  static API_FILEUPLOAD_URL = process.env.NEXT_PUBLIC_FILEUPLOAD_URL;
  static CLF_TOKEN = process.env.NEXT_PUBLIC_CLF_TOKEN;
  static CLF_ACCESS_ID = process.env.NEXT_PUBLIC_CLF_ACCESS_ID;
  static CLF_ACCESS_SECRET = process.env.NEXT_PUBLIC_CLF_ACCESS_SECRET;
  static CLF_ENDPOINT = process.env.NEXT_PUBLIC_CLF_ENDPOINT;
  static CLF_BUCKET = process.env.NEXT_PUBLIC_CLF_BUCKET;
}
