import {Link} from "react-router-dom"

const Header = () => {
  return (
    <>
    <div className="text-center mt-[20px]">
        <Link to="/name" className="bg-blue-500 text-[25px] font-bold rounded-[15px] pt-[5px] pl-[10px] pr-[10px] pb-[5px] mr-[20px]">Name</Link>
        <Link to="/email" className="bg-red-500 text-[25px] font-bold rounded-[15px] pt-[5px] pl-[10px] pr-[10px] pb-[5px] mr-[20px]">Emails</Link>
        <Link to="/zipcode" className="bg-green-500 text-[25px] font-bold rounded-[15px] pt-[5px] pl-[10px] pr-[10px] pb-[5px] mr-[20px]">ZipCode</Link>
    </div>
    </>
  )
}

export default Header