// App Modal Component
const appModal = {
  template: `#app-modal-template`,
  props: {
    title: {
      type: String,
      default: "Modal",
    },
    large: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["close"],
};
