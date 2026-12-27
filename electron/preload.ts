import { ipcRenderer, contextBridge } from 'electron'

contextBridge.exposeInMainWorld('mnAPI', {
  selectProgram: () => ipcRenderer.invoke('dialog:select-program'),
  selectFolder: () => ipcRenderer.invoke('dialog:select-folder'),
  selectWallpaper: () => ipcRenderer.invoke('dialog:select-wallpaper'),
  selectShortcutIcon: () => ipcRenderer.invoke('dialog:select-shortcut-icon'),
  getFileIcon: (filePath: string) => ipcRenderer.invoke('file:get-icon', filePath),
  getAppVersion: () => ipcRenderer.invoke('app:get-version'),

  loadPrograms: () => ipcRenderer.invoke('programs:load'),
  savePrograms: (programs: unknown) => ipcRenderer.invoke('programs:save', programs),
  launchProgram: (program: { path: string; type: string }) =>
    ipcRenderer.invoke('program:launch', program),

  loadSettings: () => ipcRenderer.invoke('settings:load'),
  saveSettings: (settings: unknown) => ipcRenderer.invoke('settings:save', settings),
  loadDiaries: () => ipcRenderer.invoke('diaries:load'),
  saveDiaries: (diaries: unknown) => ipcRenderer.invoke('diaries:save', diaries),
  loadCalendarSchedules: () => ipcRenderer.invoke('calendar-schedules:load'),
  saveCalendarSchedules: (schedules: unknown) => ipcRenderer.invoke('calendar-schedules:save', schedules),
  loadTodoTasks: () => ipcRenderer.invoke('todo-tasks:load'),
  saveTodoTasks: (tasks: unknown) => ipcRenderer.invoke('todo-tasks:save', tasks),
  listVocabularyDates: () => ipcRenderer.invoke('vocabulary:list-dates'),
  loadVocabularyDate: (dateKey: string) => ipcRenderer.invoke('vocabulary:load-date', dateKey),
  saveVocabularyDate: (dateKey: string, words: unknown) => ipcRenderer.invoke('vocabulary:save-date', dateKey, words),
  checkVocabularyMeaning: (payload: { word: string; correctMeaning: string; answer: string }) =>
    ipcRenderer.invoke('vocabulary:check-meaning', payload),
  showSystemNotification: (options: { title: string; body?: string }) =>
    ipcRenderer.invoke('notifications:show', options),
  loadKaraoke: () => ipcRenderer.invoke('karaoke:load'),
  saveKaraoke: (library: unknown) => ipcRenderer.invoke('karaoke:save', library),
  loadLikedTracks: () => ipcRenderer.invoke('liked-tracks:load'),
  saveLikedTracks: (trackIds: string[]) => ipcRenderer.invoke('liked-tracks:save', trackIds),

  // YouTube
  isYoutubeMusicAuthenticated: () => ipcRenderer.invoke('youtube-music:is-authenticated'),
  loginYoutubeMusic: () => ipcRenderer.invoke('youtube-music:login'),
  logoutYoutubeMusic: () => ipcRenderer.invoke('youtube-music:logout'),
  getYoutubeMusicAccount: () => ipcRenderer.invoke('youtube-music:get-account'),
  getYoutubeMusicPlaylists: () => ipcRenderer.invoke('youtube-music:get-playlists'),
  getYoutubeMusicLikedSongs: () => ipcRenderer.invoke('youtube-music:get-liked-songs'),
  getYoutubeMusicPlaylistTracks: (playlistId: string) =>
    ipcRenderer.invoke('youtube-music:get-playlist-tracks', playlistId),
  loadYoutubeMusicTrackCache: () =>
    ipcRenderer.invoke('youtube-music:load-track-cache'),
  saveYoutubeMusicTrackCache: (cache: unknown) =>
    ipcRenderer.invoke('youtube-music:save-track-cache', cache),
  loadYoutubeMusicPlaylistCovers: () =>
    ipcRenderer.invoke('youtube-music:load-playlist-covers'),
  changeYoutubeMusicPlaylistCover: (playlistId: string, theme: 'light' | 'dark') =>
    ipcRenderer.invoke('youtube-music:change-playlist-cover', playlistId, theme),

  loadAIChatHistory: () =>
    ipcRenderer.invoke('ai-chat:load-history'),
  saveAIChatHistory: (history: unknown) =>
    ipcRenderer.invoke('ai-chat:save-history', history),
  clearAIChatHistory: () =>
    ipcRenderer.invoke('ai-chat:clear-history'),
  sendAIChatMessage: (
    messages: { role: 'user' | 'assistant'; content: string }[],
    context?: unknown,
  ) =>
    ipcRenderer.invoke('ai-chat:send', { messages, context }),

  setStartWithWindows: (enabled: boolean) =>
    ipcRenderer.invoke('settings:set-start-with-windows', enabled),

  getAudioDevice: () => ipcRenderer.invoke('device:get-audio'),
  outputVolume: (level?: number) => ipcRenderer.invoke('device:output-volume', level),
  toggleOverlayLock: () => ipcRenderer.send('overlay:toggle-lock'),
  onOverlayMenu: (callback: (x: number) => void) => {
    ipcRenderer.on('overlay:menu', (_event, x: number) => callback(x))
  },
  onOverlayLocked: (callback: (locked: boolean) => void) => {
    ipcRenderer.on('overlay:locked', (_event, locked: boolean) => callback(locked))
  },
  getMicrophoneState: () => ipcRenderer.invoke('device:get-microphone'),
  toggleMicrophoneMute: () => ipcRenderer.invoke('device:toggle-microphone'),
  onMicrophoneChanged: (callback: (state: { available: boolean; muted: boolean | null; error?: string }) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, state: { available: boolean; muted: boolean | null; error?: string }) => callback(state)
    ipcRenderer.on('device:microphone-changed', listener)
    return () => ipcRenderer.removeListener('device:microphone-changed', listener)
  },
  setAudioDevice: (device: 'speaker' | 'headphone') =>
    ipcRenderer.invoke('device:set-audio', device),
  onAudioDeviceChanged: (callback: (device: 'speaker' | 'headphone') => void) => {
    const listener = (_event: Electron.IpcRendererEvent, device: 'speaker' | 'headphone') => {
      callback(device)
    }

    ipcRenderer.on('device:audio-changed', listener)

    return () => {
      ipcRenderer.removeListener('device:audio-changed', listener)
    }
  },
  onSettingsChanged: (callback: (settings: unknown) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, settings: unknown) => {
      callback(settings)
    }

    ipcRenderer.on('settings:changed', listener)

    return () => {
      ipcRenderer.removeListener('settings:changed', listener)
    }
  },
  getMonitorOrientation: () => ipcRenderer.invoke('device:get-monitor'),
  setMonitorOrientation: (orientation: 'horizontal' | 'vertical') =>
    ipcRenderer.invoke('device:set-monitor', orientation),

  minimizeWindow: () => ipcRenderer.invoke('window:minimize'),
  closeWindow: () => ipcRenderer.invoke('window:close'),
  setMinimalWindowMode: (enabled: boolean) => ipcRenderer.invoke('window:set-minimal-mode', enabled),

  checkForUpdates: () => ipcRenderer.invoke('updater:check-for-updates'),
  downloadUpdate: () => ipcRenderer.invoke('updater:download-update'),
  installUpdate: () => ipcRenderer.invoke('updater:install-update'),

  onUpdateAvailable: (callback: (info: { version: string }) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, info: { version: string }) => {
      callback(info)
    }

    ipcRenderer.on('updater:update-available', listener)

    return () => {
      ipcRenderer.removeListener('updater:update-available', listener)
    }
  },

  onUpdateProgress: (callback: (progress: { percent: number }) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, progress: { percent: number }) => {
      callback(progress)
    }

    ipcRenderer.on('updater:download-progress', listener)

    return () => {
      ipcRenderer.removeListener('updater:download-progress', listener)
    }
  },

  onUpdateDownloaded: (callback: (info: { version: string }) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, info: { version: string }) => {
      callback(info)
    }

    ipcRenderer.on('updater:update-downloaded', listener)

    return () => {
      ipcRenderer.removeListener('updater:update-downloaded', listener)
    }
  },
})
