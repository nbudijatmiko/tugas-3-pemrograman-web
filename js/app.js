// Main Vue App
const { createApp } = Vue;

const app = createApp({
  data() {
    return {
      activeTab: "home",
      tabs: [
        { id: "home", name: "Home", icon: "fas fa-home" },
        { id: "stock", name: "Stok Bahan Ajar", icon: "fas fa-boxes" },
        { id: "tracking", name: "Tracking DO", icon: "fas fa-truck" },
      ],
      materials: [],
      orders: [],
      upbjjList: [],
      kategoriList: [],
      pengirimanList: [],
      paketList: [],
    };
  },
  async mounted() {
    // Load all data
    await this.loadAllData();
  },
  methods: {
    async loadAllData() {
      try {
        // Load data secara parallel
        const [
          materials,
          orders,
          upbjjList,
          kategoriList,
          pengirimanList,
          paketList,
        ] = await Promise.all([
          apiService.getMaterials(),
          apiService.getOrders(),
          apiService.getUpbjjList(),
          apiService.getKategoriList(),
          apiService.getPengirimanList(),
          apiService.getPaketList(),
        ]);

        this.materials = materials;
        this.orders = orders;
        this.upbjjList = upbjjList;
        this.kategoriList = kategoriList;
        this.pengirimanList = pengirimanList;
        this.paketList = paketList;
      } catch (error) {
        // Fallback data
        this.materials = this.getMockMaterials();
        this.orders = this.getMockOrders();
        this.upbjjList = [
          "Jakarta",
          "Surabaya",
          "Makassar",
          "Padang",
          "Denpasar",
        ];
        this.kategoriList = [
          "MK Wajib",
          "MK Pilihan",
          "Praktikum",
          "Problem-Based",
        ];
        this.pengirimanList = [
          { kode: "REG", nama: "Reguler (3-5 hari)" },
          { kode: "EXP", nama: "Ekspres (1-2 hari)" },
        ];
        this.paketList = this.getMockPaket();
      }
    },
    handleMaterialsUpdate(updatedMaterials) {
      this.materials = updatedMaterials;
    },
    handleOrdersUpdate(updatedOrders) {
      this.orders = updatedOrders;
    },
    getMockMaterials() {
      return [
        {
          kode: "EKMA4116",
          judul: "Pengantar Manajemen",
          kategori: "MK Wajib",
          upbjj: "Jakarta",
          lokasiRak: "R1-A3",
          harga: 65000,
          qty: 28,
          safety: 20,
          catatanHTML: "<em>Edisi 2024, cetak ulang</em>",
        },
      ];
    },
    getMockOrders() {
      return [
        {
          nomorDo: "DO2025-0001",
          nim: "123456789",
          nama: "Rina Wulandari",
          status: "Dalam Perjalanan",
          ekspedisi: "JNE",
          tanggalKirim: "2025-08-25",
          paket: "PAKET-UT-001",
          total: 120000,
          perjalanan: [
            {
              waktu: "2025-08-25 10:12:20",
              keterangan: "Penerimaan di Loket: TANGSEL",
            },
          ],
        },
      ];
    },
    getMockPaket() {
      return [
        {
          kode: "PAKET-UT-001",
          nama: "PAKET IPS Dasar",
          isi: ["EKMA4116", "EKMA4115"],
          harga: 120000,
        },
      ];
    },
  },
});

// Register components
app.component("status-badge", statusBadge);
app.component("app-modal", appModal);
app.component("stock-management", stockManagement);
app.component("do-tracking", doTracking);

// Mount the app
app.mount("#app");
