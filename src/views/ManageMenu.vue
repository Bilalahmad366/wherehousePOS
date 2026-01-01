<template>
    <div class="p-6 space-y-6 min-h-[70vh] bg-gradient-to-br from-[#0a1630] via-[#0f244d] to-[#0a1630]">

        <!-- HEADER -->
        <div class="flex justify-between items-center">
            <div>
                <h1 class="text-2xl font-bold text-white">Menus</h1>
                <p class="text-white/60 text-sm">Manage Menus</p>
            </div>

            <button @click="openForm()" class="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600
             text-white font-medium hover:opacity-90 transition cursor-pointer">
                + Add Menu
            </button>
        </div>

        <!-- SEARCH -->
        <div class="flex justify-end">
            <input v-model="search" placeholder="Search menu..." class="px-4 py-2 w-64 rounded-xl bg-white/10 border border-white/20
             text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <!-- TABLE -->
        <div class="overflow-x-auto rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20">
            <table class="min-w-full text-white ">
                <thead class="bg-white/10">
                    <tr>
                        <th class="px-6 py-4 text-left">#</th>
                        <th class="px-6 py-4 text-left">Name</th>
                        <th class="px-6 py-4 text-left">Total Cost</th>
                        <th class="px-6 py-4 text-left">Sale Price</th>
                        <th class="px-6 py-4 text-left">profit</th>
                        <th class="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="(menu, index) in paginatedData" :key="menu._id"
                        class="border-t border-white/10 hover:bg-white/5 transition">

                        <td class="px-6 py-4">{{ index + 1 + (currentPage - 1) * pageSize }}</td>
                        <td class="px-6 py-4 font-medium">{{ menu.name }}</td>
                        <td class="px-6 py-4">{{ menu.totalIngredientCost }}</td>
                        <td class="px-6 py-4">{{ menu.salePrice }}</td>
                        <td class="px-6 py-4">{{ menu.profit }}</td>

                        <td class="px-6 py-4 text-right flex justify-end gap-2">
                            <button @click="openForm(menu)"
                                class="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20">Edit</button>
                            <button @click="deleteMenu(menu._id)"
                                class="px-3 py-1 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30">Delete</button>
                        </td>

                    </tr>

                    <tr v-if="paginatedData.length === 0">
                        <td colspan="4" class="px-6 py-6 text-center text-white/60">No menu found</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- PAGINATION -->
        <div class="flex justify-end items-center gap-2 text-white">
            <button @click="currentPage--" :disabled="currentPage === 1"
                class="px-3 py-1 rounded bg-white/10 disabled:opacity-40">Prev</button>

            <button v-for="page in totalPages" :key="page" @click="currentPage = page"
                :class="['px-3 py-1 rounded', currentPage === page ? 'bg-blue-600' : 'bg-white/10']">{{ page }}</button>

            <button @click="currentPage++" :disabled="currentPage === totalPages"
                class="px-3 py-1 rounded bg-white/10 disabled:opacity-40">Next</button>
        </div>

        <!-- MODAL -->
        <TransitionRoot appear :show="showModal" as="template">
            <Dialog as="div" class="relative z-50" @close="closeForm">

                <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0"
                    enter-to="opacity-100" leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                    <div class="fixed inset-0 bg-black/70 backdrop-blur-sm" />
                </TransitionChild>

                <div class="fixed inset-0 flex items-center justify-center p-4">
                    <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 scale-95"
                        enter-to="opacity-100 scale-100" leave="ease-in duration-200" leave-from="opacity-100 scale-100"
                        leave-to="opacity-0 scale-95">

                        <DialogPanel
                            class="w-full max-w-md rounded-2xl bg-[#0D1D3E] border border-white/10 shadow-2xl p-6 text-white">

                            <DialogTitle class="text-xl font-semibold mb-4">{{ editingId ? 'Edit Menu' : 'Add Menu' }}
                            </DialogTitle>

                            <!-- NAME -->
                            <input v-model="form.name" placeholder="Menu name"
                                class="w-full mb-3 px-3 py-2 rounded bg-white/10 border border-white/20 text-white" />

                            <!-- SALE PRICE -->
                            <input v-model.number="form.salePrice" type="number" placeholder="Sale price"
                                class="w-full mb-4 px-3 py-2 rounded bg-white/10 border border-white/20 text-white" />

                            <!-- INGREDIENTS -->
                            <h3 class="font-semibold mb-2">Ingredients</h3>
                            <div class="max-h-42 overflow-auto pr-5">
                                <div v-for="(ing, index) in form.ingredients" :key="index" class="flex gap-2 mb-2 ">
                                    <select v-model="ing.ingredientId"
                                        class="flex-1 px-2 py-2 rounded border border-white/20 ">
                                        <option class="text-black" value="">Select ingredient</option>
                                        <option class="text-black" v-for="i in ingredients" :key="i._id" :value="i._id">
                                            {{ i.name }}
                                        </option>
                                    </select>

                                    <input v-model.number="ing.quantity" type="number" placeholder="Qty"
                                        class="w-20 px-2 py-2 rounded bg-white/10 border border-white/20" />

                                    <select v-model="ing.unit"
                                        class="w-24 px-2 py-2 rounded bg-white/10 border border-white/20 ">
                                        <option class="text-black" value="">Select unit</option>
                                        <option class="text-black" v-for="u in units" :key="u._id" :value="u._id">{{
                                            u.name }}</option>
                                    </select>

                                    <button @click="removeIngredient(index)"
                                        class="text-red-400 cursor-pointer">✕</button>
                                </div>
                            </div>

                            <button @click="addIngredient" class="text-blue-400 text-sm mb-4 cursor-pointer">+ Add
                                Ingredient</button>

                            <div class="flex justify-end gap-2">
                                <button @click="closeForm"
                                    class="px-4 py-2 border cursor-pointer border-white/20 rounded">Cancel</button>
                                <button @click="submitForm"
                                    class="px-4 py-2 cursor-pointer bg-green-600 rounded text-white">Save</button>
                            </div>

                        </DialogPanel>
                    </TransitionChild>
                </div>

            </Dialog>
        </TransitionRoot>

    </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from "@headlessui/vue";
import { FetchMenu, AddMenu, UpdateMenu, DeleteMenu, GetIngredients, getUnits, GetMenuById } from "@/utils/helper";
import showMessage from "@/components/common/SweetAlert";
import { confirmDelete } from "@/components/common/DeleteAlert";

/* STATE */
const menus = ref([]);
const ingredients = ref([]);
const units = ref([]);
const search = ref("");
const showModal = ref(false);
const editingId = ref(null);

/* FORM */
const form = ref({ name: "", salePrice: null, ingredients: [] });

/* PAGINATION */
const currentPage = ref(1);
const pageSize = 5;

const filteredMenu = computed(() => menus.value.filter(m => m.name.toLowerCase().includes(search.value.toLowerCase())));
const totalPages = computed(() => Math.max(1, Math.ceil(filteredMenu.value.length / pageSize)));
const paginatedData = computed(() => filteredMenu.value.slice((currentPage.value - 1) * pageSize, currentPage.value * pageSize));

/* API */
const fetchMenus = async () => { const res = await FetchMenu(); menus.value = res.data || []; };
const fetchIngredients = async () => { const res = await GetIngredients(); ingredients.value = res.ingredients || []; };
const fetchUnits = async () => { const res = await getUnits(); units.value = res.data || []; };

/* MODAL */
const openForm = async (menu = null) => {
    if (menu) {
        editingId.value = menu._id;

        const res = await GetMenuById(menu._id);

        form.value = {
            name: res.menu.name,
            salePrice: res.menu.salePrice,
            ingredients: res.menu.ingredients.map(i => ({
                ingredientId: i.ingredientId?._id || i.ingredientId,
                quantity: i.quantity,
                unit: i.unit._id || i.unit
            }))
        };
    } else {
        resetForm();
    }

    showModal.value = true;
};

const closeForm = () => { showModal.value = false; };
const resetForm = () => { editingId.value = null; form.value = { name: "", salePrice: null, ingredients: [] }; };

/* INGREDIENTS */
const addIngredient = () => { form.value.ingredients.push({ ingredientId: "", quantity: null, unit: "" }); };
const removeIngredient = (index) => { form.value.ingredients.splice(index, 1); };

/* VALIDATION */
const validateForm = () => {
    if (!form.value.name.trim()) { showMessage("Menu name is required", "error"); return false; }
    if (!form.value.salePrice || form.value.salePrice <= 0) { showMessage("Sale price must be greater than 0", "error"); return false; }
    if (!form.value.ingredients.length) { showMessage("At least one ingredient is required", "error"); return false; }
    for (let i of form.value.ingredients) {
        if (!i.ingredientId) { showMessage("Select ingredient", "error"); return false; }
        if (!i.unit) { showMessage("Select unit", "error"); return false; }
        if (!i.quantity || i.quantity <= 0) { showMessage("Quantity must be greater than 0", "error"); return false; }
    }
    return true;
};

/* SAVE */
const submitForm = async () => {
    if (!validateForm()) return;
    if (editingId.value) { await UpdateMenu(editingId.value, form.value); showMessage("Menu Updated Successfully"); }
    else { await AddMenu(form.value); showMessage("Menu Added Successfully"); }
    closeForm(); fetchMenus();
};

/* DELETE */
const deleteMenu = async (id) => {
    const confirmed = await confirmDelete({ title: "Delete Menu?", text: "Menu will be permanently removed." });
    if (!confirmed) return;
    await DeleteMenu(id); showMessage("Menu Deleted"); fetchMenus();
};

/* INITIAL FETCH */
onMounted(() => { fetchMenus(); fetchIngredients(); fetchUnits(); });
</script>
