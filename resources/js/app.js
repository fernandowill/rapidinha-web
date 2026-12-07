import Alpine from 'alpinejs'

Alpine.data('alert', () => ({
  isVisible: true,
  init() {
    setTimeout(() => (this.isVisible = false), 4000)
  },
}))

Alpine.data('uploadForm', () => ({
  submitting: false,
  videoUrl: null,
  videoName: '',
  thumbUrl: null,
  thumbFromVideo: false,

  pickVideo(event) {
    const file = event.target.files[0]
    if (!file) return
    this.videoUrl = URL.createObjectURL(file)
    this.videoName = file.name
  },

  clearVideo() {
    this.$refs.videoInput.value = ''
    this.videoUrl = null
    this.videoName = ''
    if (this.thumbFromVideo) {
      this.$refs.thumbInput.value = ''
      this.thumbUrl = null
      this.thumbFromVideo = false
    }
  },

  pickThumb(event) {
    const file = event.target.files[0]
    if (!file) return
    this.thumbUrl = URL.createObjectURL(file)
    this.thumbFromVideo = false
  },

  videoReady() {
    if (this.thumbUrl) return
    const video = this.$refs.player
    video.addEventListener('seeked', () => this.useFrame(), { once: true })
    video.currentTime = Math.min(1, video.duration / 4)
  },

  useFrame() {
    const video = this.$refs.player
    const scale = Math.min(1, 720 / video.videoWidth)
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth * scale
    canvas.height = video.videoHeight * scale
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)

    canvas.toBlob(
      (blob) => {
        const files = new DataTransfer()
        files.items.add(new File([blob], 'capa.jpg', { type: 'image/jpeg' }))
        this.$refs.thumbInput.files = files.files
        this.thumbUrl = URL.createObjectURL(blob)
        this.thumbFromVideo = true
      },
      'image/jpeg',
      0.85
    )
  },
}))

Alpine.store('menu', {
  toggle() {
    const mini = document.documentElement.classList.toggle('menu-mini')
    localStorage.setItem('menu', mini ? 'mini' : 'full')
  },
})

window.Alpine = Alpine
Alpine.start()
