import { create } from 'zustand'

const useAudioStore = create((set, get) => ({
  // Existing states
  isMuted: false,
  isDeafened: false,
  botExists: false,
  
  // THÊM: States cho transcript management
  completedTranscripts: new Map(), // Lưu transcript đã hoàn thành
  processedSegmentIds: new Set(), // Track các segment đã xử lý
  
  // Existing actions
  toggleMic: () => set((state) => ({ isMuted: !state.isMuted })),
  toggleDeafened: () => set((state) => ({ isDeafened: !state.isDeafened })),
  setMicState: (enabled) => set({ isMuted: !enabled }),
  setDeafenedState: (enabled) => set({ isDeafened: !enabled }),
  setBotExists: (exists) => set({ botExists: exists }),
  
  // THÊM: Actions cho transcript management
  addCompletedTranscript: (segmentId, text, sender) => {
    const state = get()
    
    // Kiểm tra duplicate
    if (state.processedSegmentIds.has(segmentId)) {
      console.log('⏭️ Transcript đã được xử lý:', segmentId)
      return false
    }
    
    // Thêm vào store
    const newTranscripts = new Map(state.completedTranscripts)
    const newProcessedIds = new Set(state.processedSegmentIds)
    
    newTranscripts.set(segmentId, {
      text,
      sender,
      timestamp: Date.now(),
      id: segmentId
    })
    newProcessedIds.add(segmentId)
    
    set({
      completedTranscripts: newTranscripts,
      processedSegmentIds: newProcessedIds
    })
    
    console.log('✅ Transcript đã lưu vào Zustand:', { segmentId, text: text.substring(0, 50) + '...', sender })
    return true
  },
  
  // Xóa transcript cũ (để tránh memory leak)
  clearOldTranscripts: () => {
    const state = get()
    const now = Date.now()
    const FIVE_MINUTES = 5 * 60 * 1000
    
    const newTranscripts = new Map()
    const newProcessedIds = new Set()
    
    state.completedTranscripts.forEach((transcript, id) => {
      if (now - transcript.timestamp < FIVE_MINUTES) {
        newTranscripts.set(id, transcript)
        newProcessedIds.add(id)
      }
    })
    
    set({
      completedTranscripts: newTranscripts,
      processedSegmentIds: newProcessedIds
    })
  },
  
  // Reset transcripts
  resetTranscripts: () => set({
    completedTranscripts: new Map(),
    processedSegmentIds: new Set()
  })
}))

export default useAudioStore