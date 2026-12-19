// The parts of the File System Access API the app uses that TypeScript's DOM
// types leave out. Only Chromium browsers have them, so the picker may be
// missing (decision 0033).
type FolderAccess = { mode: 'read' | 'readwrite' }

interface FileSystemHandle {
  queryPermission(access: FolderAccess): Promise<PermissionState>
  requestPermission(access: FolderAccess): Promise<PermissionState>
}

interface Window {
  showDirectoryPicker?: (
    options: FolderAccess & { id: string; startIn: 'documents' },
  ) => Promise<FileSystemDirectoryHandle>
}
