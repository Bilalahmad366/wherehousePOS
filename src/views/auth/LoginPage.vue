<template>
    <div
        class="relative min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#13315c] via-[#134074] to-[#13315c] overflow-hidden">

        <!-- Floating Neon Particles -->
        <div class="absolute w-full h-full top-0 left-0 overflow-hidden">
            <span v-for="n in 30" :key="n" class="particle"></span>
        </div>

        <!-- Animated Blobs -->
        <div class="absolute w-full h-full top-0 left-0 overflow-hidden">
            <div class="blob bg-[#134074]"></div>
            <div class="blob bg-[#13315c] animation-delay-2000"></div>
            <div class="blob bg-[#134074] animation-delay-4000"></div>
        </div>

        <!-- Glassmorphic Login Card -->
        <div
            class="relative z-10 w-full max-w-sm p-10 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl transition duration-500">

            <!-- Logo -->
            <div class=" mb-8 flex justify-center tracking-wide drop-shadow-lg animate-pulse">
                <img src="/logo.png" alt="logo" class="h-22 ">
            </div>

            <!-- Form -->
            <form @submit.prevent="submitForm" class="space-y-6">
                <!-- Email -->
                <div>
                    <label class="text-white text-sm font-semibold">Email</label>
                    <input v-model="email" type="email" placeholder="username@gmail.com"
                        class="w-full px-5 py-3 mt-2 rounded-xl bg-white/10 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-[#134074] focus:border-[#134074] transition duration-300 glow-input" />
                    <p v-if="errors.email" class="text-red-400 text-xs mt-1">{{ errors.email }}</p>
                </div>

                <!-- Password -->
                <div>
                    <label class="text-white text-sm font-semibold">Password</label>
                    <div class="relative">
                        <input v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="Password"
                            class="w-full px-5 py-3 mt-2 rounded-xl bg-white/10 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-[#134074] focus:border-[#134074] transition duration-300 glow-input" />
                        <button type="button" @click="showPassword = !showPassword"
                            class="absolute right-3 top-3 text-white font-medium hover:text-[#134074] transition duration-300">
                            {{ showPassword ? 'Hide' : 'Show' }}
                        </button>
                    </div>
                    <p v-if="errors.password" class="text-red-400 text-xs mt-1">{{ errors.password }}</p>
                </div>

                <!-- Button -->
                <button :disabled="loading" type="submit"
                    class="w-full py-3 mt-4 bg-gradient-to-r from-[#134074] to-[#13315c] rounded-xl text-white font-bold text-lg hover:scale-105 transform transition duration-300 shadow-lg hover:shadow-2xl glow-button">

                    <span>
                        <loader v-if="loading" class=" w-full " />
                        <span v-else>Sign Up</span>
                    </span>

                </button>
            </form>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { Login } from '@/utils/helper'
import showMessage from '@/components/common/SweetAlert';
import loader from '@/components/icons/icon-loader.vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const email = ref('');
const password = ref('');
const showPassword = ref(false);
const loading = ref(false);

const errors = reactive({
    email: '',
    password: ''
});

const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

const submitForm = async () => {
    errors.email = ''
    errors.password = ''

    if (!email.value) errors.email = 'Email is required'
    else if (!validateEmail(email.value)) errors.email = 'Invalid email'

    if (!password.value) errors.password = 'Password is required'
    else if (password.value.length < 6) errors.password = 'Password must be 6+ characters'

    if (!errors.email && !errors.password) {

        let data = {
            email: email.value,
            password: password.value
        }

        try {
            loading.value = true;
            await Login(data);
            showMessage('login successfully');
            router.push('/dashboard')
        } catch (error) {
            console.warn(error)
            showMessage(`${error.response?.data?.message || ' error occured'}`, 'error')
        } finally {
            loading.value = false;
        }
    }
}
</script>

<style scoped>
/* Floating particles */
.particle {
    position: absolute;
    width: 6px;
    height: 6px;
    background: rgba(255, 255, 255, 0.7);
    border-radius: 50%;
    animation: float 8s infinite;
    top: calc(100% * var(--i));
    left: calc(100% * var(--j));
    opacity: 0.5;
}

.particle:nth-child(n) {
    --i: calc(var(--n) / 30);
    --j: calc(var(--n) / 30);
}

/* Particle animation */
@keyframes float {
    0% {
        transform: translateY(0) translateX(0);
        opacity: 0.5;
    }

    50% {
        transform: translateY(-100px) translateX(50px);
        opacity: 1;
    }

    100% {
        transform: translateY(0) translateX(0);
        opacity: 0.5;
    }
}

/* Blobs */
.blob {
    position: absolute;
    width: 20rem;
    height: 20rem;
    border-radius: 50%;
    opacity: 0.25;
    top: -5rem;
    left: -5rem;
    filter: blur(120px);
    animation: blob 10s infinite;
}

.animation-delay-2000 {
    animation-delay: 2s;
}

.animation-delay-4000 {
    animation-delay: 4s;
}

@keyframes blob {

    0%,
    100% {
        transform: translate(0, 0) scale(1);
    }

    33% {
        transform: translate(30px, -20px) scale(1.1);
    }

    66% {
        transform: translate(-20px, 30px) scale(1.2);
    }
}

/* Glow Inputs */
.glow-input:focus {
    box-shadow: 0 0 12px rgba(19, 64, 116, 0.8);
}

/* Glow Button */
.glow-button {
    box-shadow: 0 0 20px rgba(19, 64, 116, 0.8);
}

.glow-button:hover {
    box-shadow: 0 0 30px rgba(19, 64, 116, 1);
}

/* Pulse animation for logo */
@keyframes pulse {

    0%,
    100% {
        transform: scale(1);
        opacity: 1;
    }

    50% {
        transform: scale(1.1);
        opacity: 0.8;
    }
}

.animate-pulse {
    animation: pulse 2s infinite;
}
</style>
