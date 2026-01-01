<template>
    <div class="p-6 space-y-6   min-h-[70vh]   bg-gradient-to-br from-[#0a1630] via-[#0f244d] to-[#0a1630]">

        <!-- Header -->
        <div class="flex justify-between items-center">

            <div>
                <h1 class="text-2xl font-bold text-white">Ingredients</h1>
                <p class="text-white/60 text-sm">Manage Ingredients</p>
            </div>
            <button @click="openModal()" class="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600
        text-white font-medium hover:opacity-90 transition">
                + Add Ingredient
            </button>
        </div>

        <!-- Search -->
        <div class="flex justify-end">
            <input v-model="search" placeholder="Search ingredient..." class="px-4 py-2 w-64 rounded-xl bg-white/10 border border-white/20
        text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <!-- Table -->
        <div class="overflow-x-auto rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20">
            <table class="min-w-full text-white">
                <thead class="bg-white/10">
                    <tr>
                        <th class="px-6 py-4 text-left">#</th>
                        <th class="px-6 py-4 text-left">Name</th>
                        <th class="px-6 py-4 text-left">Stock</th>
                        <th class="px-6 py-4 text-left">Cost</th>
                        <th class="px-6 py-4 pr-20 text-right">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="(ingredient, index) in paginatedData" :key="ingredient._id"
                        class="border-t border-white/10 hover:bg-white/5 transition">
                        <td class="px-6 py-4">
                            {{ index + 1 + (currentPage - 1) * pageSize }}
                        </td>
                        <td class="px-6 py-4 font-medium">{{ ingredient.name }}</td>
                        <td class="px-6 py-4">
                            {{ ingredient.stock }} {{ ingredient.unit?.name || "-" }}
                        </td>
                        <td class="px-6 py-4">{{ ingredient.costPrice }}</td>
                        <td class="px-5 py-3 text-right flex justify-end gap-2">
                            <button @click="openModal(ingredient)"
                                class="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20">
                                Edit
                            </button>

                            <button @click="deleteIngredient(ingredient._id)" class="px-3 py-1 rounded-lg
                  bg-red-500/20 text-red-300 hover:bg-red-500/30">
                                Delete
                            </button>
                        </td>
                    </tr>

                    <tr v-if="paginatedData.length === 0">
                        <td colspan="6" class="px-6 py-6 text-center text-white/60">
                            No ingredients found
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- Pagination -->
        <div class="flex justify-end items-center gap-2 text-white">
            <button @click="currentPage--" :disabled="currentPage === 1"
                class="px-3 py-1 rounded bg-white/10 disabled:opacity-40">
                Prev
            </button>

            <button v-for="page in totalPages" :key="page" @click="currentPage = page" :class="[
                'px-3 py-1 rounded',
                currentPage === page ? 'bg-blue-600' : 'bg-white/10'
            ]">
                {{ page }}
            </button>

            <button @click="currentPage++" :disabled="currentPage === totalPages"
                class="px-3 py-1 rounded bg-white/10 disabled:opacity-40">
                Next
            </button>
        </div>

        <!-- MODAL -->
        <TransitionRoot appear :show="showModal" as="template">
            <Dialog as="div" class="relative z-50" @close="closeModal">

                <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0"
                    enter-to="opacity-100" leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                    <div class="fixed inset-0 bg-black/70 backdrop-blur-sm" />
                </TransitionChild>

                <div class="fixed inset-0 flex items-center justify-center p-4">
                    <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 scale-95"
                        enter-to="opacity-100 scale-100" leave="ease-in duration-200" leave-from="opacity-100 scale-100"
                        leave-to="opacity-0 scale-95">
                        <DialogPanel class="w-full max-w-md rounded-2xl
              bg-[#0D1D3E]
              border border-white/10 shadow-2xl p-6 text-white">

                            <DialogTitle class="text-xl font-bold mb-4">
                                {{ selectedIngredient ? 'Update' : 'Add' }} Ingredient
                            </DialogTitle>

                            <form @submit.prevent="saveIngredient" class="space-y-4">

                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                                    <!-- LEFT COLUMN -->
                                    <div class="space-y-4">

                                        <!-- Ingredient Name -->
                                        <div>
                                            <label class="label">
                                                Ingredient Name <span class="text-red-500">*</span>
                                            </label>
                                            <input v-model="form.name" class="input" />
                                            <p v-if="errors.name" class="error">{{ errors.name }}</p>
                                        </div>

                                        <!-- Cost -->
                                        <div>
                                            <label class="label">Cost Price</label>
                                            <input v-model.number="form.costPrice" type="number" min="0"
                                                class="input" />
                                        </div>

                                    </div>

                                    <!-- RIGHT COLUMN -->
                                    <div class="space-y-4">

                                        <!-- Unit -->
                                        <div>
                                            <label class="label">
                                                Unit <span class="text-red-500">*</span>
                                            </label>
                                            <select v-model="form.unit" class="input">
                                                <option class="bg-gray-800" value="">Select Unit</option>
                                                <option v-for="u in units" :key="u._id" :value="u._id"
                                                    class="bg-gray-800">
                                                    {{ u.name }} ({{ u.baseUnit }})
                                                </option>
                                            </select>
                                            <p v-if="errors.unit" class="error">{{ errors.unit }}</p>
                                        </div>

                                        <!-- Opening Stock -->
                                        <div>
                                            <label class="label">Opening Stock</label>
                                            <input v-model.number="form.stock" type="number" min="0" class="input" />
                                        </div>

                                    </div>
                                </div>




                                <div class="flex justify-end gap-3 pt-4">
                                    <button type="button" @click="closeModal"
                                        class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition">
                                        Cancel
                                    </button>

                                    <button type="submit"
                                        class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition">
                                        Save
                                    </button>
                                </div>

                            </form>

                        </DialogPanel>
                    </TransitionChild>
                </div>

            </Dialog>
        </TransitionRoot>

    </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import {
    Dialog,
    DialogPanel,
    DialogTitle,
    TransitionChild,
    TransitionRoot
} from "@headlessui/vue";

import {
    GetIngredients,
    AddIngredients,
    UpdateIngredient,
    getUnits,
    DeleteIngredient
} from "@/utils/helper";
import showMessage from "@/components/common/SweetAlert";
import { confirmDelete } from "@/components/common/DeleteAlert";
const ingredients = ref([]);
const units = ref([]);
const search = ref("");

const showModal = ref(false);
const selectedIngredient = ref(null);

const form = ref({
    name: "",
    unit: "",
    stock: 0,
    costPrice: 0,
});

const errors = ref({});

const currentPage = ref(1);
const pageSize = 5;

/* SEARCH */
const filteredIngredients = computed(() =>
    ingredients.value.filter(i =>
        i.name.toLowerCase().includes(search.value.toLowerCase())
    )
);

/* PAGINATION */
const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredIngredients.value.length / pageSize))
);

const paginatedData = computed(() => {
    const start = (currentPage.value - 1) * pageSize;
    return filteredIngredients.value.slice(start, start + pageSize);
});

/* API */
const fetchIngredients = async () => {
    const res = await GetIngredients();
    ingredients.value = Array.isArray(res.ingredients) ? res.ingredients : [];
};

const fetchUnits = async () => {
    const res = await getUnits();
    units.value = res.data || [];
};

/* MODAL */
const openModal = (ingredient = null) => {
    selectedIngredient.value = ingredient;
    form.value = ingredient
        ? {
            name: ingredient.name,

            unit: ingredient.unit?._id,
            stock: ingredient.stock,
            costPrice: ingredient.costPrice,
        }
        : { name: "", unit: "", stock: 0, costPrice: 0 };

    errors.value = {};
    showModal.value = true;
};

const closeModal = () => {
    showModal.value = false;
};

/* REAL-TIME VALIDATION */
const validateField = (field) => {
    if (field === "name")
        errors.value.name = form.value.name ? "" : "Name is required";

    if (field === "unit")
        errors.value.unit = form.value.unit ? "" : "Unit is required";
};

watch(() => form.value.name, () => validateField("name"));
watch(() => form.value.unit, () => validateField("unit"));

const validate = () => {
    validateField("name");
    validateField("category");
    validateField("unit");
    return !errors.value.name && !errors.value.category && !errors.value.unit;
};

const deleteIngredient = async (id) => {
    const confirmed = await confirmDelete({
        title: 'Delete Ingredient ?',
        text: 'Ingredient will be permanently removed.',
    })

    if (!confirmed) return
    await DeleteIngredient(id);
    showMessage('Ingredient Deleted Successfully');
    await fetchIngredients();
};

/* SAVE */
const saveIngredient = async () => {
    if (!validate()) return;

    if (selectedIngredient.value) {
        await UpdateIngredient(selectedIngredient.value._id, form.value);
        showMessage('Ingredient Updated Successfully')
    } else {
        await AddIngredients(form.value);
        showMessage('Ingredient Added Successfully')
    }
    await fetchIngredients();
    closeModal();
};

onMounted(async () => {
    await fetchUnits();
    await fetchIngredients();
});
</script>
