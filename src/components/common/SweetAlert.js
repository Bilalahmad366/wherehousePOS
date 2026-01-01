import Swal from 'sweetalert2'

const showMessage = (msg = '', type = 'success') => {
  const toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    customClass: { container: 'toast' },
    didOpen: (toast) => {
      const title = toast.querySelector('.swal2-title')
      if (title) {
        title.style.fontSize = '14px'
        title.style.margin = '0'
      }
    },
  })

  toast.fire({
    icon: type,
    title: msg,
    padding: '10px 20px',
  })
}

export default showMessage
