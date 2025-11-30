// Stock Management Component
const stockManagement = {
  template: `#stock-management-template`,
  props: {
    materials: {
      type: Array,
      required: true,
    },
    upbjjList: {
      type: Array,
      default: () => [],
    },
    kategoriList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      showAddModal: false,
      showEditModal: false,
      tooltipMaterial: null,
      filters: {
        upbjj: "",
        kategori: "",
        status: "",
      },
      sortBy: "judul",
      sortOrder: "asc",
      newMaterial: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      },
      editMaterialData: null,
    };
  },
  mounted() {},
  computed: {
    filteredKategoriList() {
      if (!this.filters.upbjj) {
        return this.kategoriList;
      }
      const materialsInUpbjj = this.materials.filter(
        (m) => m.upbjj === this.filters.upbjj
      );
      const kategoriSet = new Set(materialsInUpbjj.map((m) => m.kategori));
      return Array.from(kategoriSet);
    },
    filteredMaterials() {
      let filtered = this.materials;

      // Apply filters
      if (this.filters.upbjj) {
        filtered = filtered.filter((m) => m.upbjj === this.filters.upbjj);
      }
      if (this.filters.kategori) {
        filtered = filtered.filter((m) => m.kategori === this.filters.kategori);
      }
      if (this.filters.status) {
        if (this.filters.status === "reorder") {
          filtered = filtered.filter((m) => m.qty < m.safety || m.qty === 0);
        } else {
          filtered = filtered.filter(
            (m) => this.getStockStatus(m) === this.filters.status
          );
        }
      }

      // Apply sorting
      filtered = filtered.sort((a, b) => {
        let aValue = a[this.sortBy];
        let bValue = b[this.sortBy];

        if (
          this.sortBy === "harga" ||
          this.sortBy === "qty" ||
          this.sortBy === "safety"
        ) {
          aValue = Number(aValue);
          bValue = Number(bValue);
        }

        if (this.sortOrder === "asc") {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });

      return filtered;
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
    getStockStatus(material) {
      if (material.qty === 0) {
        return "kosong";
      } else if (material.qty < material.safety) {
        return "menipis";
      } else {
        return "aman";
      }
    },
    showTooltip(material) {
      this.tooltipMaterial = material.kode;
    },
    hideTooltip() {
      this.tooltipMaterial = null;
    },
    updateKategoriOptions() {
      this.filters.kategori = "";
    },
    resetFilters() {
      this.filters = {
        upbjj: "",
        kategori: "",
        status: "",
      };
    },
    openAddModal() {
      this.showAddModal = true;
      this.newMaterial = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      };
    },
    closeAddModal() {
      this.showAddModal = false;
      this.resetNewMaterialForm();
    },
    resetNewMaterialForm() {
      this.newMaterial = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      };
    },
    addMaterial() {
      if (!this.validateMaterialForm(this.newMaterial)) {
        return;
      }

      if (this.newMaterial.qty < this.newMaterial.safety) {
        if (
          !confirm(
            "Stok kurang dari safety stock. Apakah Anda yakin ingin melanjutkan?"
          )
        ) {
          return;
        }
      }

      // Generate ID untuk material baru
      const newMaterial = {
        ...this.newMaterial,
        id: Date.now().toString(), // Tambahkan ID untuk konsistensi
      };

      const updatedMaterials = [...this.materials, newMaterial];
      this.$emit("update-materials", updatedMaterials);

      this.showSuccessMessage("Bahan ajar berhasil ditambahkan!");
      this.closeAddModal();
    },
    validateMaterialForm(material) {
      if (
        !material.kode ||
        !material.judul ||
        !material.kategori ||
        !material.upbjj ||
        material.harga <= 0 ||
        material.qty < 0 ||
        material.safety < 0
      ) {
        alert("Harap isi semua field yang wajib diisi dengan benar!");
        return false;
      }
      return true;
    },
    showSuccessMessage(message) {
      alert(message);
    },
    editMaterial(material) {
      this.editMaterialData = { ...material };
      this.showEditModal = true;
    },
    updateMaterial() {
      if (!this.validateMaterialForm(this.editMaterialData)) {
        return;
      }

      const updatedMaterials = this.materials.map((m) =>
        m.kode === this.editMaterialData.kode ? this.editMaterialData : m
      );
      this.$emit("update-materials", updatedMaterials);

      this.closeEditModal();
      this.showSuccessMessage("Bahan ajar berhasil diupdate!");
    },
    closeEditModal() {
      this.showEditModal = false;
      this.editMaterialData = null;
    },
    deleteMaterial(materialKode) {
      if (confirm("Apakah Anda yakin ingin menghapus bahan ajar ini?")) {
        const updatedMaterials = this.materials.filter(
          (m) => m.kode !== materialKode
        );
        this.$emit("update-materials", updatedMaterials);
        this.showSuccessMessage("Bahan ajar berhasil dihapus!");
      }
    },
    sorting(field) {
      this.sortBy = field;
      this.sortOrder = this.sortOrder == "asc" ? "desc" : "asc";
    },
  },
};
