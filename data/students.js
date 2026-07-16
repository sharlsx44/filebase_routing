// Mock data source. In a real app this would come from a database or API.
const students = [
  {
    id: "1",
    name: "Charles Grefalda",
    course: "BS Information Technology",
    year: "3rd Year",
    email: "charles.grefalda@example.edu",
    address: "Daet, Camarines Norte, Bicol Region, PH",
  },
  {
    id: "2",
    name: "Maria Santos",
    course: "BS Computer Science",
    year: "2nd Year",
    email: "maria.santos@example.edu",
    address: "Naga City, Camarines Sur, Bicol Region, PH",
  },
  {
    id: "3",
    name: "Juan Dela Cruz",
    course: "BS Information Systems",
    year: "4th Year",
    email: "juan.delacruz@example.edu",
    address: "Legazpi City, Albay, Bicol Region, PH",
  },
];

export function getAllStudents() {
  return students;
}

export function getStudentById(id) {
  return students.find((s) => s.id === id);
}

export default students;
