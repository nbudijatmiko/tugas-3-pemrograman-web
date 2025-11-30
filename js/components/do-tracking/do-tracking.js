// DO Tracking Component
const doTracking = {
  template: `#do-tracking-template`,
  props: {
    orders: {
      type: Array,
      required: true,
    },
    paketlist: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      searchQuery: "",
      showAddOrderForm: false,
      selectedOrder: null,
      newOrder: {
        nim: "",
        nama: "",
        ekspedisi: "",
        paketId: "",
        tanggalKirim: "",
      },
      newProgress: {
        status: "",
        keterangan: "",
      },
    };
  },
  computed: {
    filteredOrders() {
      if (!this.searchQuery) {
        return this.orders;
      }
      const query = this.searchQuery.toLowerCase();
      return this.orders.filter(
        (order) =>
          order.nomorDo.toLowerCase().includes(query) ||
          order.nim.toLowerCase().includes(query)
      );
    },
    selectedPaket() {
      return this.paketlist.find((p) => p.kode === this.newOrder.paketId);
    },
  },
  methods: {
    formatCurrency(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(value);
    },
    formatDate(date) {
      const options = {
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      return date.toLocaleDateString("id-ID", options);
    },
    generateDoNumber() {
      const year = new Date().getFullYear();
      const sequence = this.orders.length + 1;
      return `DO${year}-${sequence.toString().padStart(3, "0")}`;
    },
    getPaketName(paketId) {
      const paket = this.paketlist.find((p) => p.kode === paketId);
      return paket ? `${paket.kode} - ${paket.nama}` : "Unknown Paket";
    },
    getLastStatus(order) {
      return order.status;
    },
    searchOrders() {
      // Search is handled in computed property
    },
    clearSearch() {
      this.searchQuery = "";
    },
    addOrder() {
      // Simple validation
      if (
        !this.newOrder.nim ||
        !this.newOrder.nama ||
        !this.newOrder.ekspedisi ||
        !this.newOrder.paketId
      ) {
        alert("Harap isi semua field yang wajib diisi!");
        return;
      }

      const selectedPaket = this.paketlist.find(
        (p) => p.kode === this.newOrder.paketId
      );
      if (!selectedPaket) {
        alert("Paket tidak valid!");
        return;
      }

      const newOrder = {
        nomorDo: this.generateDoNumber(),
        nim: this.newOrder.nim,
        nama: this.newOrder.nama,
        ekspedisi: this.newOrder.ekspedisi,
        paketId: this.newOrder.paketId,
        paket: this.newOrder.paket,
        tanggalKirim: this.formatDate(new Date()),
        total: selectedPaket.harga,
        perjalanan: [
          {
            id: "1",
            waktu: new Date().toLocaleString("id-ID"),
            status: "diproses",
            keterangan: "Pesanan diterima dan sedang diproses",
          },
        ],
        status: "diproses",
      };

      const updatedOrders = [...this.orders, newOrder];
      this.$emit("update-orders", updatedOrders);

      this.cancelAddOrder();
      alert("Delivery Order berhasil ditambahkan!");
    },
    cancelAddOrder() {
      this.showAddOrderForm = false;
      this.newOrder = {
        nim: "",
        nama: "",
        ekspedisi: "",
        paketId: "",
        tanggalKirim: "",
      };
    },
    updatePaketDetail() {
      // This will trigger the selectedPaket computed property
    },
    viewOrderDetails(order) {
      this.selectedOrder = { ...order };
    },
    closeOrderDetails() {
      this.selectedOrder = null;
      this.newProgress = {
        status: "",
        keterangan: "",
      };
    },
    addProgress(order) {
      this.selectedOrder = { ...order };
    },
    submitProgress() {
      if (!this.newProgress.status || !this.newProgress.keterangan) {
        alert("Harap isi status dan keterangan!");
        return;
      }

      const perjalanan = {
        id: (this.selectedOrder.perjalanan.length + 1).toString(),
        waktu: new Date().toLocaleString("id-ID"),
        keterangan: `${this.newProgress.status} : ${this.newProgress.keterangan}`,
      };

      this.selectedOrder.status = this.newProgress.status;
      const updatedOrder = {
        ...this.selectedOrder,
        perjalanan: [...this.selectedOrder.perjalanan, perjalanan],
      };

      const updatedOrders = this.orders.map((order) => {
        return order.nomorDo === updatedOrder.nomorDo ? updatedOrder : order;
      });

      this.$emit("update-orders", updatedOrders);
      this.selectedOrder = updatedOrder;
      this.newProgress = {
        status: "",
        keterangan: "",
      };

      alert("Progress berhasil ditambahkan!");
    },
  },
};
