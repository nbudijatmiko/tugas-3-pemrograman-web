// API Service
const apiService = {
  async getMaterials() {
    try {
      const response = await fetch("./data/dataBahanAjar.json");
      const data = await response.json();
      return data.stok || [];
    } catch (error) {
      console.error("Error fetching materials:", error);
      return this.getFallbackMaterials();
    }
  },

  async getOrders() {
    try {
      const response = await fetch("./data/dataBahanAjar.json");
      const data = await response.json();
      return data.tracking || [];
    } catch (error) {
      console.error("Error fetching orders:", error);
      return this.getFallbackOrders();
    }
  },

  async getPaketList() {
    try {
      const response = await fetch("./data/dataBahanAjar.json");
      const data = await response.json();
      return data.paket || [];
    } catch (error) {
      console.error("Error fetching paket:", error);
      return this.getFallbackPaket();
    }
  },

  async getUpbjjList() {
    try {
      const response = await fetch("./data/dataBahanAjar.json");
      const data = await response.json();
      return data.upbjjList || [];
    } catch (error) {
      console.error("Error fetching upbjj:", error);
      return ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"];
    }
  },

  async getKategoriList() {
    try {
      const response = await fetch("./data/dataBahanAjar.json");
      const data = await response.json();
      return data.kategoriList || [];
    } catch (error) {
      console.error("Error fetching kategori:", error);
      return ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"];
    }
  },

  async getPengirimanList() {
    try {
      const response = await fetch("./data/dataBahanAjar.json");
      const data = await response.json();
      return data.pengirimanList || [];
    } catch (error) {
      console.error("Error fetching pengiriman:", error);
      return [
        { kode: "REG", nama: "Reguler (3-5 hari)" },
        { kode: "EXP", nama: "Ekspres (1-2 hari)" },
      ];
    }
  },

  getFallbackMaterials() {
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
      {
        kode: "EKMA4115",
        judul: "Pengantar Akuntansi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A4",
        harga: 60000,
        qty: 7,
        safety: 15,
        catatanHTML: "<strong>Cover baru</strong>",
      },
    ];
  },

  getFallbackOrders() {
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

  getFallbackPaket() {
    return [
      {
        kode: "PAKET-UT-001",
        nama: "PAKET IPS Dasar",
        isi: ["EKMA4116", "EKMA4115"],
        harga: 120000,
      },
      {
        kode: "PAKET-UT-002",
        nama: "PAKET IPA Dasar",
        isi: ["BIOL4201", "FISIP4001"],
        harga: 140000,
      },
    ];
  },
};
