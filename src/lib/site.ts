import { AccessibilityIcon, ActivityIcon, ClipboardPlusIcon, PillIcon, StethoscopeIcon, TabletsIcon } from "lucide-react"

// Facts already on the live site (Locations, About, Footer). No new claims.
export const OUTLETS = [
  {
    id: "bukit-changgang",
    short: "Bukit Changgang",
    name: "Farmasi Alde Bukit Changgang",
    town: "Banting",
    addressLines: ["No 3, Jln SD1 1/1, Taman Seri Dagang", "Kampung Bukit Changgang", "42700 Banting, Selangor"],
    hours: "9 am to 9 pm",
    opens: 9 * 60,
    closes: 21 * 60,
    days: "Open daily",
    phone: "017-874 8600",
    tel: "+60178748600",
    email: "farmasialdebc@gmail.com",
    directions: "https://www.google.com/maps/search/?api=1&query=Farmasi+Alde+Bukit+Changgang",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.6583359372897!2d101.61370737475506!3d2.8302289975076087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdb98c7c164589%3A0x9520d98c8143c0e8!2sFarmasi%20Alde%20Bukit%20Changgang!5e0!3m2!1sen!2smy!4v1684304454305!5m2!1sen!2smy",
  },
  {
    id: "salak-tinggi",
    short: "Salak Tinggi",
    name: "Farmasi Alde Salak Tinggi",
    town: "Sepang",
    addressLines: ["Desa Sri Qaseh, 30, Jln Sri Qaseh Permai", "43900 Sepang, Selangor"],
    hours: "9:30 am to 9:30 pm",
    opens: 9 * 60 + 30,
    closes: 21 * 60 + 30,
    days: "Open daily",
    phone: "017-648 4050",
    tel: "+60176484050",
    email: "farmasialdesalaktinggi@gmail.com",
    directions: "https://www.google.com/maps/search/?api=1&query=Farmasi+Alde+Salak+Tinggi",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3985.0524839288395!2d101.71841607475458!3d2.8052360975132387!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdc7581150b3c1%3A0x809c926d5426b6d8!2sFarmasi%20Alde%20Salak%20Tinggi!5e0!3m2!1sen!2smy!4v1684304391717!5m2!1sen!2smy",
  },
] as const

export type Outlet = (typeof OUTLETS)[number]

export const SERVICES = [
  { id: "medicines", icon: PillIcon, title: "Prescription and OTC medicines", description: "A wide range of prescription and over-the-counter medicines, dispensed with counselling." },
  { id: "supplements", icon: TabletsIcon, title: "Vitamins and supplements", description: "Vitamins and dietary supplements, with a pharmacist to help you choose." },
  { id: "equipment", icon: AccessibilityIcon, title: "Home medical equipment", description: "Quality equipment for home healthcare needs." },
  { id: "devices", icon: ActivityIcon, title: "Health monitoring devices", description: "Devices for monitoring your health at home." },
  { id: "screening", icon: StethoscopeIcon, title: "Health screenings", description: "Regular check-ups and health screenings at the outlet." },
  { id: "chronic", icon: ClipboardPlusIcon, title: "Chronic disease advice", description: "Advice on managing long-term conditions from our pharmacists." },
] as const

export const BRAND = {
  name: "Farmasi Alde",
  company: "FARMASI ALDE SDN. BHD.",
  registration: "202201018007 (1463704-M)",
}

// Answers quote the published policy pages and About copy. Links go to the full terms.
export const FAQS = [
  {
    id: "pharmacist",
    question: "Will I see a pharmacist?",
    answer: "Yes. Every outlet is staffed by a registered pharmacist, and we are open every day.",
  },
  {
    id: "delivery",
    question: "Do you deliver?",
    answer: "Within Malaysia. Orders confirmed before 3:00 pm on a working day go to the courier the same day. Klang Valley and Selangor take 1 to 2 working days.",
    href: "/delivery-policy",
  },
  {
    id: "cold-chain",
    question: "Can every medicine be delivered?",
    answer: "No. Cold chain items and controlled medicines are not couriered. They are collected in store after a pharmacist consultation.",
    href: "/delivery-policy",
  },
  {
    id: "returns",
    question: "Can I return an item?",
    answer: "Unopened, unused items in their original packaging, within 3 days of receiving them, with proof of purchase. Medicines cannot be returned once they leave the premises.",
    href: "/refund-policy",
  },
] as const
