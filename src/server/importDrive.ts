import "dotenv/config";
import { google } from "googleapis";

export async function fetchAllFiles() {
  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
  );

  auth.setCredentials({
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
  });

  const drive = google.drive({
    version: "v3",
    auth,
  });

  let pageToken: string | undefined;

  const allFiles = [];

  do {
    const res = await drive.files.list({
      supportsAllDrives: true,
      includeItemsFromAllDrives: true,
      corpora: "allDrives",

      pageSize: 1000,

      pageToken,

      fields:
        "nextPageToken, files(id,name,mimeType,parents,modifiedTime,webViewLink)",
    });

    allFiles.push(...(res.data.files ?? []));

    pageToken = res.data.nextPageToken ?? undefined;
  } while (pageToken);

  return allFiles;
}
