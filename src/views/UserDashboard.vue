<template>
    <div class="p-6 min-h-screen bg-gradient-to-br from-[#0a1630] via-[#0f244d] to-[#0a1630] space-y-6">

        <!-- HEADER -->
        <div>
            <h1 class="text-3xl font-bold text-white">Dashboard</h1>
            <p class="text-white/60">Business Summary</p>
        </div>

        <!-- SUMMARY CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="bg-[#0D1D3E] rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition">
                <p class="text-sm">Total Orders</p>
                <p class="text-2xl font-bold">{{ summary.totalOrders || 0 }}</p>
            </div>
            <div class="bg-[#0D1D3E] rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition">
                <p class="text-sm">Total Sales</p>
                <p class="text-2xl font-bold">Rs {{ summary.totalSalesAmount || 0 }}</p>
            </div>
            <div class="bg-[#0D1D3E] rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition">
                <p class="text-sm">Total Cost</p>
                <p class="text-2xl font-bold">Rs {{ summary.totalCost || 0 }}</p>
            </div>
            <div class="bg-[#0D1D3E] rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition">
                <p class="text-sm">Total Profit</p>
                <p class="text-2xl font-bold">Rs {{ summary.totalProfit || 0 }}</p>
            </div>
        </div>

        <!-- TOP MENUS -->
        <div class="bg-[#0D1D3E] rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition">
            <h2 class="text-xl font-semibold mb-4">Top Selling Menus</h2>
            <ul class="space-y-2">
                <li v-for="menu in summary.topMenus" :key="menu._id"
                    class="flex justify-between bg-[#12224b] p-3 rounded-lg">
                    <span>{{ menu.name }}</span>
                    <span>{{ menu.quantity }} pcs (Rs {{ menu.totalSales }})</span>
                </li>
                <li v-if="!summary.topMenus?.length" class="text-white/60 text-center py-3">No data</li>
            </ul>
        </div>

        <!-- CHARTS -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <!-- Daily Sales -->
            <div class="bg-[#0D1D3E] p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition">
                <h2 class="text-xl font-semibold mb-4">Daily Sales</h2>
                <apexchart type="bar" height="320" :options="dailyOptions" :series="dailySeries" />
            </div>

            <!-- Weekly Sales -->
            <div class="bg-[#0D1D3E] p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition">
                <h2 class="text-xl font-semibold mb-4">Weekly Sales</h2>
                <apexchart type="line" height="320" :options="weeklyOptions" :series="weeklySeries" />
            </div>

            <!-- Monthly Sales -->
            <div class="bg-[#0D1D3E] p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition">
                <h2 class="text-xl font-semibold mb-4">Monthly Sales</h2>
                <apexchart type="line" height="320" :options="monthlyOptions" :series="monthlySeries" />
            </div>

            <!-- Yearly Sales -->
            <div class="bg-[#0D1D3E] p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition">
                <h2 class="text-xl font-semibold mb-4">Yearly Sales</h2>
                <apexchart type="area" height="320" :options="yearlyOptions" :series="yearlySeries" />
            </div>

        </div>

    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import ApexCharts from "vue3-apexcharts";
import { DashboardSummary } from "@/utils/helper";

const summary = ref({
    totalOrders: 0,
    totalSalesAmount: 0,
    totalCost: 0,
    totalProfit: 0,
    topMenus: [],
    dailySales: [],
    weeklySales: [],
    monthlySales: [],
    yearlySales: []
});

// ---------- ApexCharts ---------- //
const dailySeries = ref([{ name: "Sales", data: [] }]);
const dailyOptions = ref({
    chart: { id: "daily-sales", toolbar: { show: false }, zoom: { enabled: false } },
    xaxis: { categories: [] },
    theme: { mode: 'dark' },
    dataLabels: { enabled: false }
});

const weeklySeries = ref([{ name: "Sales", data: [] }]);
const weeklyOptions = ref({
    chart: { id: "weekly-sales", toolbar: { show: false }, zoom: { enabled: false } },
    xaxis: { categories: [] },
    theme: { mode: 'dark' },
    dataLabels: { enabled: false }
});

const monthlySeries = ref([{ name: "Sales", data: [] }]);
const monthlyOptions = ref({
    chart: { id: "monthly-sales", toolbar: { show: false }, zoom: { enabled: false } },
    xaxis: { categories: [] },
    theme: { mode: 'dark' },
    dataLabels: { enabled: false }
});

const yearlySeries = ref([{ name: "Sales", data: [] }]);
const yearlyOptions = ref({
    chart: { id: "yearly-sales", toolbar: { show: false }, zoom: { enabled: false } },
    xaxis: { categories: [] },
    theme: { mode: 'dark' },
    dataLabels: { enabled: false }
});

// ---------- Fetch Dashboard ---------- //
const fetchDashboard = async () => {
    const res = await DashboardSummary();
    if (!res.success) return;

    summary.value = res.data;

    // Daily
    dailyOptions.value.xaxis.categories = summary.value.dailySales.map(d => d.date);
    dailySeries.value[0].data = summary.value.dailySales.map(d => d.total);

    // Weekly
    weeklyOptions.value.xaxis.categories = summary.value.weeklySales.map(d => d.week);
    weeklySeries.value[0].data = summary.value.weeklySales.map(d => d.total);

    // Monthly
    monthlyOptions.value.xaxis.categories = summary.value.monthlySales.map(d => d.month);
    monthlySeries.value[0].data = summary.value.monthlySales.map(d => d.total);

    // Yearly
    yearlyOptions.value.xaxis.categories = summary.value.yearlySales.map(d => d.year);
    yearlySeries.value[0].data = summary.value.yearlySales.map(d => d.total);
};

onMounted(() => {
    fetchDashboard();
});
</script>
