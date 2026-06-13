import { fetchAllFiles } from "./importDrive";
import { db } from "./prisma";

export async function syncDrive() {
  const files = await fetchAllFiles();

  for (const file of files) {
    await db.driveItem.upsert({
      where: {
        id: file.id!,
      },

      create: {
        id: file.id!,
        name: file.name ?? "",
        mimeType: file.mimeType ?? "",

        parentId: file.parents?.[0],

        modifiedTime: file.modifiedTime ? new Date(file.modifiedTime) : null,

        webViewLink: file.webViewLink,
      },

      update: {
        name: file.name ?? "",

        mimeType: file.mimeType ?? "",

        parentId: file.parents?.[0],

        modifiedTime: file.modifiedTime ? new Date(file.modifiedTime) : null,

        webViewLink: file.webViewLink,
      },
    });
  }
}
