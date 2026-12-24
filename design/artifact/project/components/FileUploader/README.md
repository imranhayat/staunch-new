<!-- generated -->
File Uploader: A dashed drop zone and a row per file. The zone is a label around a hidden file input. Rows show uploading with progress, done and error with a reason and a retry.

**Exports.** `FileUploader`, `FILE_RECORD_KINDS`, `FILE_UPLOADER_STATES`, `FILE_UPLOADER_VARIANTS`, all on `window.Staunch`.

**Override hook.** `.ds-c-FileUploader`. A rule under `/* FileUploader */` in `overrides.css` restyles it on every page that uses it. This preview also contains `.ds-c-Typography`, `.ds-c-UploadIcon`, `.ds-c-Label`, `.ds-c-CircleAlertIcon`, `.ds-c-FileIcon`, `.ds-c-Progress`, `.ds-c-Button`, `.ds-c-XIcon`, `.ds-c-CircleCheckIcon`, `.ds-c-DownloadIcon`, `.ds-c-IconTile`, `.ds-c-Tag`.

**Source.** `app/shared/ui/file-uploader`. Colour, size, radius, shadow and spacing come from the tokens; anything structural goes to the developer as a change request.
