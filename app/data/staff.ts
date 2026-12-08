export type StaffMember = {
  id: number;
  name: string;
  position: string;
  specialization: string;
  email: string;
  phone: string;
  image: string;
};

/*
  Available staff photos in /public/staff/:
    ha.jpg  → Habtu Beyene
    ts.jpg  → Tsadiku Ayekegn
    ya.jpg  → Yasin Mohammed
    se.jpg  → Selehadin Murad

  Staff members without a dedicated photo use the closest
  available image as a placeholder until real photos are added.
*/
export const staff: StaffMember[] = [
  {
    id: 1,
    name: "Dr. Tesfaye Kebede",
    position: "Head of Department",
    specialization: "Mechatronics Engineering",
    email: "teacher1@wku.edu.et",
    phone: "+251 9XX XXX XXX",
    image: "/staff/h.jpg", // placeholder — replace when photo is available
  },
  {
    id: 2,
    name: "Solomon Dargie",
    position: "Lecturer",
    specialization: "Mechatronics Engineering",
    email: "teacher3@wku.edu.et",
    phone: "+251 9XX XXX XXX",
    image: "/staff/t.jpg", // placeholder — replace when photo is available
  },
  {
    id: 3,
    name: "Habtu Beyene",
    position: "Lecturer",
    specialization: "Mechatronics Engineering",
    email: "teacher4@wku.edu.et",
    phone: "+251 9XX XXX XXX",
    image: "/staff/ha.jpg",
  },
  {
    id: 4,
    name: "Tariku Bewuket",
    position: "Lecturer",
    specialization: "Mechatronics Engineering",
    email: "teacher5@wku.edu.et",
    phone: "+251 9XX XXX XXX",
    image: "/staff/y.jpg", // placeholder — replace when photo is available
  },
  {
    id: 5,
    name: "Tsadiku Ayekegn",
    position: "Lecturer",
    specialization: "Mechatronics Engineering",
    email: "teacher6@wku.edu.et",
    phone: "+251 9XX XXX XXX",
    image: "/staff/ts.jpg",
  },
  {
    id: 6,
    name: "Fantahun Admas",
    position: "Lecturer",
    specialization: "Mechatronics Engineering",
    email: "fantahun@wku.edu.et",
    phone: "+251 9XX XXX XXX",
    image: "/staff/h.jpg", // placeholder — replace when photo is available
  },
  {
    id: 7,
    name: "Yasin Mohammed",
    position: "Technical Assistant",
    specialization: "Mechatronics Engineering",
    email: "yasin@wku.edu.et",
    phone: "+251 9XX XXX XXX",
    image: "/staff/ya.jpg",
  },
  {
    id: 8,
    name: "Kalkidan",
    position: "Technical Assistant",
    specialization: "Mechatronics Engineering",
    email: "kalkidan@wku.edu.et",
    phone: "+251 9XX XXX XXX",
    image: "/staff/t.jpg", // placeholder — replace when photo is available
  },
  {
    id: 9,
    name: "Selehadin Murad",
    position: "Technical Assistant",
    specialization: "Software Engineering",
    email: "selehadin@wku.edu.et",
    phone: "+251 9XX XXX XXX",
    image: "/staff/se.jpg",
  },
];
