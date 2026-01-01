<template>
    <header class="sticky top-0 w-full z-50
    bg-gradient-to-r from-[#13315c]/90 to-[#134074]/20
    backdrop-blur-3xl backdrop-saturate-200
    border-b border-white/20
    shadow-[0_8px_30px_rgb(0,0,0,0.25)]">
        <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

            <!-- Logo -->
            <div class="flex items-center gap-2 text-white text-2xl font-extrabold">
                <img src="/logo.png" alt="logo" class="h-11">
                <span class="text-[#9ecbff]">POS</span>
            </div>

            <!-- Desktop Menu -->
            <nav class="hidden md:flex items-center gap-8 text-white/80 font-medium">

                <RouterLink to="/dashboard" class="hover:text-white transition"
                    active-class="text-white font-semibold border-b-2 border-[#9ecbff] pb-1">
                    Dashboard
                </RouterLink>

                <RouterLink to="/units" class="hover:text-white transition"
                    active-class="text-white font-semibold border-b-2 border-[#9ecbff] pb-1">
                    Manage Units
                </RouterLink>

                <RouterLink to="/ingredients" class="hover:text-white transition"
                    active-class="text-white font-semibold border-b-2 border-[#9ecbff] pb-1">
                    Manage Ingredients
                </RouterLink>
                <RouterLink to="/manage-menu" class="hover:text-white transition"
                    active-class="text-white font-semibold border-b-2 border-[#9ecbff] pb-1">
                    Manage Menu
                </RouterLink>
                <RouterLink to="/sale" class="hover:text-white transition"
                    active-class="text-white font-semibold border-b-2 border-[#9ecbff] pb-1">
                    POS
                </RouterLink>


            </nav>

            <!-- Right Side -->
            <div class="flex items-center gap-3 relative">

                <!-- Mobile Menu Button -->
                <button @click="mobileMenu = !mobileMenu" class="md:hidden text-white text-2xl">
                    ☰
                </button>

                <!-- Profile -->
                <button @click="toggleDropdown" class="flex items-center gap-3 px-4 py-2 rounded-xl
          bg-white/10 hover:bg-white/20 transition text-white">
                    <div class="w-9 h-9 rounded-full bg-gradient-to-br from-[#134074] to-[#13315c]
            flex items-center justify-center font-bold">
                        {{ initials }}
                    </div>

                    <span class="hidden md:block font-medium">
                        {{ user.name }}
                    </span>
                </button>

                <!-- Profile Dropdown -->
                <div v-if="showDropdown" class="absolute right-0 top-full mt-3 w-64
          bg-gradient-to-br from-[#13315c] to-[#134074]
          backdrop-blur-xl rounded-2xl shadow-2xl
          border border-white/10 overflow-hidden">
                    <div class="px-5 py-4 border-b border-white/10">
                        <p class="text-white font-semibold">{{ user.name }}</p>
                        <p class="text-white/70 text-sm truncate">{{ user.email }}</p>
                    </div>

                    <button @click="logout" class="w-full px-5 py-3 text-left text-red-300
            hover:bg-white/10 hover:text-red-200 transition font-medium">
                        Logout
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div v-if="mobileMenu" class="md:hidden bg-gradient-to-b from-[#13315c] to-[#134074]
      border-t border-white/10">
            <nav class="flex flex-col px-6 py-4 gap-4 text-white/90 font-medium">

                <RouterLink to="/dashboard" @click="mobileMenu = false" active-class="text-[#9ecbff] font-semibold">
                    Dashboard
                </RouterLink>

                <RouterLink to="/units" @click="mobileMenu = false" active-class="text-[#9ecbff] font-semibold">
                    Manage Units
                </RouterLink>

                <RouterLink to="/ingredients" @click="mobileMenu = false" active-class="text-[#9ecbff] font-semibold">
                    Manage Ingredients
                </RouterLink>
                <RouterLink to="/manage-menu" @click="mobileMenu = false" active-class="text-[#9ecbff] font-semibold">
                    Manage Menu
                </RouterLink>
                <RouterLink to="/sale" @click="mobileMenu = false" active-class="text-[#9ecbff] font-semibold">
                    POS
                </RouterLink>



            </nav>
        </div>
    </header>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const showDropdown = ref(false)
const mobileMenu = ref(false)

const user = ref({
    name: '',
    email: ''
})

onMounted(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
        user.value = JSON.parse(storedUser)
    }
})

const initials = computed(() => {
    if (!user.value.name) return '?'
    return user.value.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
})

const toggleDropdown = () => {
    showDropdown.value = !showDropdown.value
}

const logout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    router.push('/')
}
</script>
