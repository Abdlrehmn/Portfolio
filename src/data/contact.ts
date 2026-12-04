import type { ContactDetails } from "@/types/portfolio";

const localPhone = "03305969261";
const internationalPhone = "+923305969261";

export const contact: ContactDetails = {
  email: "rummankhan125@gmail.com",
  phone: localPhone,
  phoneHref: `tel:${internationalPhone}`,
  whatsapp: `https://wa.me/${internationalPhone.slice(1)}`,
  github: "https://github.com/Abdlrehmn",
  linkedin: "",
};
