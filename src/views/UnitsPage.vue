<template>
    <main class="min-h-screen px-6 py-10
    bg-gradient-to-br from-[#0a1630] via-[#0f244d] to-[#0a1630]">
        <div class="max-w-6xl mx-auto space-y-6">

            <!-- Header -->
            <div class="flex justify-between items-center">
                <div>
                    <h1 class="text-2xl font-bold text-white">Units</h1>
                    <p class="text-white/60 text-sm">Manage unit conversions</p>
                </div>

                <button @click="openAdd" class="px-5 py-2 rounded-xl
          bg-gradient-to-r from-[#3b82f6] to-[#60a5fa]
          text-white font-semibold">
                    + Add Unit
                </button>
            </div>

            <!-- Table -->
            <div class="bg-white/10 backdrop-blur-xl
        border border-white/20 rounded-2xl overflow-auto">
                <table class="w-full text-sm text-white">
                    <thead class="bg-white/10 text-white/70">
                        <tr>
                            <th class="px-5 py-3 text-left">Name</th>
                            <th class="px-5 py-3 text-center">Type</th>
                            <th class="px-5 py-3 text-center">Base Unit</th>
                            <th class="px-5 py-3 text-center">Conversion</th>
                            <th class="px-5 py-3 text-left">Description</th>
                            <th class="px-5 py-3 text-right">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="unit in units" :key="unit._id" class="border-t border-white/10">
                            <td class="px-5 py-3 font-medium">{{ unit.name }}</td>
                            <td class="px-5 py-3 text-center capitalize">{{ unit.type }}</td>
                            <td class="px-5 py-3 text-center">{{ unit.baseUnit }}</td>
                            <td class="px-5 py-3 text-center">
                                1 = {{ unit.conversionValue }}
                            </td>
                            <td class="px-5 py-3 text-white/70">
                                {{ unit.description || "-" }}
                            </td>
                            <td class="px-5 py-3 text-right flex justify-end gap-2">
                                <button @click="openEdit(unit)"
                                    class="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20">
                                    Edit
                                </button>

                                <button @click="deleteUnit(unit._id)" class="px-3 py-1 rounded-lg
                  bg-red-500/20 text-red-300 hover:bg-red-500/30">
                                    Delete
                                </button>
                            </td>
                        </tr>

                        <tr v-if="!units.length">
                            <td colspan="6" class="py-10 text-center text-white/60">
                                No units found
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- MODAL -->
        <TransitionRoot appear :show="showModal" as="template">
            <Dialog as="div" class="relative z-50" @close="closeModal">

                <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0"
                    enter-to="opacity-100" leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                    <div class="fixed inset-0 bg-black/70 backdrop-blur-sm" />
                </TransitionChild>

                <div class="fixed inset-0 flex items-center justify-center px-4">
                    <TransitionChild as="template" enter="ease-out duration-300" enter-from="opacity-0 scale-95"
                        enter-to="opacity-100 scale-100" leave="ease-in duration-200" leave-from="opacity-100 scale-100"
                        leave-to="opacity-0 scale-95">
                        <DialogPanel class="w-full max-w-xl rounded-3xl
              bg-[#0D1D3E]
              
              border border-white/20 shadow-2xl text-white">

                            <DialogTitle class="px-6 py-4 text-lg font-bold border-b border-white/10">
                                {{ isEdit ? "Update Unit" : "Add Unit" }}
                            </DialogTitle>

                            <!-- Form -->
                            <form @submit.prevent="submit" class="p-6 grid grid-cols-2 gap-4">

                                <!-- Name -->
                                <div class="col-span-2">
                                    <label class="label">Name *</label>
                                    <input v-model="form.name" class="input" />
                                    <p v-if="errors.name" class="error">{{ errors.name }}</p>
                                </div>

                                <!-- Type -->
                                <div>
                                    <label class="label">Type *</label>
                                    <select v-model="form.type" class="input">
                                        <option class="bg-[#0D1D3E]" value="count">Count</option>
                                        <option class="bg-[#0D1D3E]" value="weight">Weight</option>
                                        <option class="bg-[#0D1D3E]" value="volume">Volume</option>
                                    </select>
                                    <p v-if="errors.type" class="error">{{ errors.type }}</p>
                                </div>

                                <!-- Base Unit -->
                                <div>
                                    <label class="label">Base Unit *</label>
                                    <select v-model="form.baseUnit" class="input">
                                        <option class="bg-[#0D1D3E]" value="">Select base unit</option>
                                        <option class="bg-[#0D1D3E]" v-for="u in baseUnits" :key="u" :value="u">
                                            {{ u }}
                                        </option>
                                    </select>
                                    <p v-if="errors.baseUnit" class="error">
                                        {{ errors.baseUnit }}
                                    </p>
                                </div>

                                <!-- Conversion -->
                                <div>
                                    <label class="label">Conversion Value *</label>
                                    <input type="number" min="0" v-model.number="form.conversionValue" class="input" />
                                    <p v-if="errors.conversionValue" class="error">
                                        {{ errors.conversionValue }}
                                    </p>
                                </div>

                                <!-- Description -->
                                <div class="col-span-2">
                                    <label class="label">Description</label>
                                    <textarea v-model="form.description" rows="3" class="input resize-none"></textarea>
                                </div>

                                <!-- Footer -->
                                <div class="col-span-2 flex justify-end gap-3 pt-4">
                                    <button type="button" @click="closeModal" class="px-4 py-2 rounded-lg bg-white/10">
                                        Cancel
                                    </button>

                                    <button type="submit"
                                        class="px-5 py-2 rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] font-semibold">
                                        {{ isEdit ? "Update" : "Add" }}
                                    </button>
                                </div>

                            </form>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </Dialog>
        </TransitionRoot>
    </main>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import {
    Dialog,
    DialogPanel,
    DialogTitle,
    TransitionChild,
    TransitionRoot,
} from "@headlessui/vue";

import {
    AddUnit,
    UpdateUnit,
    DeleteUnit,
    getUnits,
} from "@/utils/helper";
import showMessage from "@/components/common/SweetAlert";
import { confirmDelete } from "@/components/common/DeleteAlert";
const units = ref([]);
const showModal = ref(false);
const isEdit = ref(false);
const editId = ref(null);

const form = ref({
    name: "",
    type: "count",
    baseUnit: "",
    conversionValue: 1,
    description: "",
});

const errors = ref({});

/* BODY SCROLL LOCK */
watch(showModal, (v) => {
    document.body.style.overflow = v ? "hidden" : "";
});

/* FETCH */
const fetchUnits = async () => {
    const res = await getUnits();
    units.value = Array.isArray(res.data?.units)
        ? res.data.units
        : res.data || [];
};

/* BASE UNITS (unique & safe) */
const baseUnits = computed(() => {
    const set = new Set(units.value.map(u => u.name).filter(Boolean));
    return Array.from(set);
});

/* MODAL */
const openAdd = () => {
    isEdit.value = false;
    editId.value = null;
    errors.value = {};
    form.value = {
        name: "",
        type: "count",
        baseUnit: "",
        conversionValue: 1,
        description: "",
    };
    showModal.value = true;
};

const openEdit = (unit) => {
    isEdit.value = true;
    editId.value = unit._id;
    errors.value = {};
    form.value = {
        name: unit.name,
        type: unit.type,
        baseUnit: unit.baseUnit,
        conversionValue: unit.conversionValue,
        description: unit.description,
    };
    showModal.value = true;
};

const closeModal = () => {
    showModal.value = false;
};

/* REAL-TIME VALIDATION */
const validateField = (f) => {
    if (f === "name")
        errors.value.name = form.value.name ? "" : "Name is required";

    if (f === "type")
        errors.value.type = form.value.type ? "" : "Type is required";

    if (f === "baseUnit")
        errors.value.baseUnit = form.value.baseUnit ? "" : "Base unit is required";

    if (f === "conversionValue")
        errors.value.conversionValue =
            form.value.conversionValue > 0
                ? ""
                : "Conversion must be greater than 0";
};

watch(() => form.value.name, () => validateField("name"));
watch(() => form.value.type, () => validateField("type"));
watch(() => form.value.baseUnit, () => validateField("baseUnit"));
watch(() => form.value.conversionValue, () =>
    validateField("conversionValue")
);

const validate = () => {
    ["name", "type", "baseUnit", "conversionValue"].forEach(validateField);
    return !Object.values(errors.value).some(Boolean);
};

/* SUBMIT */
const submit = async () => {
    if (!validate()) return;

    if (isEdit.value) {
        await UpdateUnit(editId.value, form.value);
        showMessage('Unit Updated Successfully');
    } else {
        await AddUnit(form.value);
        showMessage('Unit Added Successfully');
    }

    closeModal();
    fetchUnits();
};

/* DELETE */
const deleteUnit = async (id) => {
    const confirmed = await confirmDelete({
        title: 'Delete Unit ?',
        text: 'Unit will be permanently removed.',
    })

    if (!confirmed) return
    await DeleteUnit(id);
    showMessage('Unit Deleted Successfully');
    fetchUnits();
};

onMounted(fetchUnits);
</script>
