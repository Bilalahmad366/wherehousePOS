<template>
    <div class="p-6 space-y-6 min-h-[70vh]
   bg-gradient-to-br from-[#0a1630] via-[#0f244d] to-[#0a1630]">

        <!-- HEADER -->
        <div class="flex justify-between items-center">
            <div>
                <h1 class="text-2xl font-bold text-white">Point of Sale</h1>
                <p class="text-white/60 text-sm">Sell menus directly</p>
            </div>

            <button @click="openForm()"
                class="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                + Add Sale
            </button>
        </div>

        <!-- SEARCH -->
        <div class="flex justify-end">
            <input v-model="search" placeholder="Search by menu name..." class="px-4 py-2 w-64 rounded-xl bg-white/10 border border-white/20
        text-white placeholder-white/60 focus:outline-none" />
        </div>

        <!-- TABLE -->
        <div class="overflow-x-auto rounded-2xl bg-white/10 border border-white/20">
            <table class="min-w-full text-white text-sm">
                <thead class="bg-white/10 text-left">
                    <tr>
                        <th class="px-6 py-4">#</th>
                        <th class="px-6 py-4">Menu</th>
                        <th class="px-6 py-4 text-center">Qty</th>
                        <th class="px-6 py-4 text-right">Total Amount</th>
                        <th class="px-6 py-4 text-right">Total Cost</th>
                        <th class="px-6 py-4 text-right">Profit</th>
                        <th class="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="(sale, index) in paginatedSales" :key="sale._id"
                        class="border-t border-white/10 hover:bg-white/5">

                        <td class="px-6 py-4">
                            {{ index + 1 + (currentPage - 1) * pageSize }}
                        </td>
                        <td class="px-6 py-4 font-medium">
                            {{ sale.menu?.name }}
                        </td>
                        <td class="px-6 py-4 text-center">
                            {{ sale.quantity }}
                        </td>
                        <td class="px-6 py-4 text-right">
                            {{ sale.totalAmount }}
                        </td>
                        <td class="px-6 py-4 text-right">
                            {{ sale.totalCost }}
                        </td>
                        <td class="px-6 py-4 text-right">
                            {{ sale.profit }}
                        </td>
                        <td class="px-6 py-4 text-right flex justify-end gap-2">
                            <button @click="openForm(sale)" class="px-3 py-1 rounded bg-white/10 hover:bg-white/20">
                                Edit
                            </button>
                            <button @click="deleteSale(sale._id)"
                                class="px-3 py-1 rounded bg-red-500/20 text-red-300 hover:bg-red-500/30">
                                Delete
                            </button>
                        </td>
                    </tr>

                    <tr v-if="!paginatedSales.length">
                        <td colspan="7" class="py-6 text-center text-white/60">
                            No sales found
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- PAGINATION -->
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
        <div v-if="showModal" class="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

            <div class="bg-[#0f244d] p-6 rounded-2xl w-96 space-y-4">
                <h2 class="text-white text-xl font-bold">
                    {{ editingId ? 'Edit Sale' : 'Add Sale' }}
                </h2>

                <select v-model="form.menuId" class="w-full px-3 py-2 rounded bg-white/10 text-white">
                    <option class="text-black" value="">Select Menu</option>
                    <option class="text-black" v-for="m in menus" :key="m._id" :value="m._id">
                        {{ m.name }} (Rs {{ m.salePrice }})
                    </option>
                </select>

                <input type="number" v-model="form.quantity" min="1" placeholder="Quantity"
                    class="w-full px-3 py-2 rounded bg-white/10 text-white" />

                <div class="flex justify-end gap-2">
                    <button @click="closeForm" class="px-4 py-2 bg-white/10 rounded">
                        Cancel
                    </button>
                    <button @click="submitForm" class="px-4 py-2 bg-blue-600 rounded text-white">
                        Save
                    </button>
                </div>
            </div>
        </div>

    </div>
</template>
<script setup>
import { ref, computed, onMounted } from "vue";
import showMessage from "@/components/common/SweetAlert";
import { confirmDelete } from "@/components/common/DeleteAlert";
import {
    FetchMenu,
    GetSales,
    AddSale,
    UpdateSale,
    DeleteSale
} from "@/utils/helper";

const sales = ref([]);
const menus = ref([]);
const search = ref("");

const showModal = ref(false);
const editingId = ref(null);
const form = ref({ menuId: "", quantity: 1 });

/* PAGINATION */
const currentPage = ref(1);
const pageSize = 5;

const filteredSales = computed(() =>
    sales.value.filter(s =>
        s.menu?.name?.toLowerCase().includes(search.value.toLowerCase())
    )
);

const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredSales.value.length / pageSize))
);

const paginatedSales = computed(() =>
    filteredSales.value.slice(
        (currentPage.value - 1) * pageSize,
        currentPage.value * pageSize
    )
);

/* API */
const fetchMenu = async () => {
    const res = await FetchMenu();
    menus.value = res.data || [];
};

const getSales = async () => {
    const res = await GetSales();
    sales.value = res.data || [];
};

/* MODAL */
const openForm = (sale = null) => {
    if (sale) {
        editingId.value = sale._id;
        form.value = {
            menuId: sale.menu?._id,
            quantity: sale.quantity
        };
    } else {
        editingId.value = null;
        form.value = { menuId: "", quantity: 1 };
    }
    showModal.value = true;
};

const closeForm = () => {
    showModal.value = false;
    editingId.value = null;
};

/* SAVE */
const submitForm = async () => {
    if (!form.value.menuId || form.value.quantity <= 0) {
        return showMessage("Menu & quantity required", "error");
    }

    if (editingId.value) {
        await UpdateSale(editingId.value, form.value);
        showMessage("Sale Updated");
    } else {
        await AddSale(form.value);
        showMessage("Sale Added");
    }

    closeForm();
    getSales();
};

/* DELETE */
const deleteSale = async (id) => {
    const ok = await confirmDelete({
        title: "Delete Sale?",
        text: "This sale will be removed permanently"
    });
    if (!ok) return;

    await DeleteSale(id);
    showMessage("Sale Deleted");
    getSales();
};

onMounted(() => {
    fetchMenu();
    getSales();
});
</script>
