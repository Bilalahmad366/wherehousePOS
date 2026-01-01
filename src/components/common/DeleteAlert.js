import Swal from 'sweetalert2'

export const confirmDelete = async ({
  title = 'Are you sure?',
  text = 'This action cannot be undone!',
  confirmText = 'Yes, delete it',
  cancelText = 'Cancel',
}) => {
  const result = await Swal.fire({
    title,
    text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
    customClass: {
      popup: 'rounded-xl',
      title: 'text-base',
      htmlContainer: 'text-sm',
      confirmButton: 'px-4 py-2',
      cancelButton: 'px-4 py-2',
    },
  })

  return result.isConfirmed
}
