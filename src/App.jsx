import MemberProfile from "./components/MemberProfile";

const members = [
  {
    id: 1,
    name: 'Alice Johnson',
    role: 'Frontend Developer',
    image: '/photo-1.jpg', 
  },
  {
    id: 2,
    name: 'Marsha Meyer',
    role: 'Backend Developer',
    image: '/photo-2.avif', 
  },
  {
    id: 3,
    name: 'Charlie Brown',
    role: 'UI/UX Designer',
    image: '/photo-3.jpg', 
  },
  {
    id: 4,
    name: 'Diana Prince',
    role: 'Project Manager',
    image: '/photo-4.jpg',
  },
  {
    id: 5,
    name: 'Camila Barrett',
    role: 'DevOps Engineer',
    image: '/photo-5.jpeg',
  },
  {
    id: 6,
    name: 'Carrie Stone',
    role: 'QA Engineer',
    image: '/photo-6.jpg',
  },
  {
    id: 7,
    name: 'Susan Hart',
    role: 'Data Scientist',
    image: '/photo-7.jpg',
  },
  {
    id: 8,
    name: 'Charlotte Hansen',
    role: 'Content Strategist',
    image: '/photo-8.jpeg',
  },
];

const App = () => {
  return (
    <div className='min-h-screen p-6 max-w-screen-xl mx-auto'>
      <h1 className='text-3xl font-bold text-center text-blue-600 mb-6'>Team Members</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {
          members.map(member => (
          <MemberProfile 
          key={member.id} 
          name={member.name} 
          role={member.role} 
          image={member.image}
          />
          ))
        }
        
      </div>
    </div>
  )
}

export default App