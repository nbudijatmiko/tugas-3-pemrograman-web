// Status Badge Component
const statusBadge = {
  template: `#status-badge-template`,
  props: {
    status: {
      type: String,
      required: true,
    },
  },
  computed: {
    statusText() {
      const statusMap = {
        aman: "Aman",
        menipis: "Menipis",
        kosong: "Kosong",
        diproses: "Diproses",
        dikirim: "Dikirim",
        "dalam perjalanan": "Dalam Perjalanan",
        "tiba di tujuan": "Tiba di Tujuan",
        selesai: "Selesai",
      };
      return statusMap[this.status] || this.status;
    },
    statusClass() {
      return `status-${this.status.replace(" ", "-")}`;
    },
    statusIcon() {
      const iconMap = {
        aman: "fas fa-check-circle",
        menipis: "fas fa-exclamation-triangle",
        kosong: "fas fa-times-circle",
        diproses: "fas fa-cog",
        dikirim: "fas fa-shipping-fast",
        "dalam perjalanan": "fas fa-truck",
        "tiba di tujuan": "fas fa-map-marker-alt",
        selesai: "fas fa-flag-checkered",
      };
      return iconMap[this.status] || "fas fa-info-circle";
    },
  },
};
