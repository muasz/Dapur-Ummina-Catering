window.DAPUR_UMMINA_SUPABASE = {
  url: "https://rhkfyhyeobeetxeibluu.supabase.co",
  key: "sb_publishable_P9q-nyiphIPytGb7H3LpeQ_xJIe5D22",
  getClient() {
    if (window.supabase && typeof window.supabase.createClient === "function") {
      return window.supabase.createClient(this.url, this.key);
    }
    return null;
  },
};
