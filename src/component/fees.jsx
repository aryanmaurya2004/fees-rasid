import { useState } from "react";

export default function FeeReceipt() {
  const [data, setData] = useState({
    receiptNo: "",
    date: "",
    name: "",
    course: "",
    amount: "",
    amountWords: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className=" p-6 min-h-screen flex items-center justify-center
  bg-gradient-to-br
  from-indigo-500 via-indigo-600 to-purple-600 ">
      <div className="bg-white p-6 rounded-2xl
            shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            hover:scale-105 hover:-translate-y-3
            transition-all duration-300
                        bg-gradient-to-br
             from-green-200 via-indigo-300 to-purple-300 w-[700px] rounded-xl  p-6 ">

        {/* HEADER */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">INFLECTION ORG Pvt Ltd</h1>
          <h2 className="text-xl font-semibold"> FEES RECEIPT</h2>

          <p className="mt-4 font-semibold"></p>

          <p className="text-sm">  </p>
          
          <p className="text-sm ">
            Phone No: _________ &nbsp;&nbsp; Enrollment No: _________
          </p>
        </div>

        {/* RECEIPT INFO */}
        <div className="flex justify-between text-sm mb-4">
          <p>
            Amount-₹
            <input
              type="text"
              name="receiptNo"
              onChange={handleChange}
              className=" shadow-[0_20px_40px_rgba(0,0,0,0.50)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.65)]
            hover:scale-105  border-b border-black outline-none ml-2 w-40"
            />
          </p>
          <p>
            Date:
            <input
              type="date"
              name="date"
              onChange={handleChange}
              className="shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            hover:scale-105 border-b border-black outline-none ml-2"
            />
          </p>
        </div>

        {/* BODY */}
        <div className="space-y-4 text-sm">
          <p>
            Student Name: 
            <input
              type="text"
              name="name"
              onChange={handleChange}
              className=" shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            hover:scale-105 border-b border-black outline-none ml-2 w-[80%]"
            />
          </p>

          <p>
             Received by:
            <input
              type="text"
              name="course"
              onChange={handleChange}
              className=" shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            hover:scale-105 border-b border-black outline-none ml-2 w-[70%]"
            />
          </p>

          <p>
            Course Name:
            <input
              type="text"
              onChange={handleChange}
              className=" shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            hover:scale-105 border-b border-black outline-none ml-2 w-48"
            />
          </p>

          <p>
            payment mode:
            <input
              type="text"
              
              onChange={handleChange}
              className=" shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            hover:scale-105 border-b border-black outline-none ml-2 w-[70%]"
            />
            
          </p>
        </div>

        {/* SIGNATURE */}
        <div className="flex justify-between mt-14 text-sm">
          <div className="text-center">
            <div className="border-t border-black w-48 shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            hover:scale-105"></div>
            <p className="mt-1 ">Signature of Student / Parent</p>
          </div>

          <div className="text-center">
            <div className="border-t border-black w-48 shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            hover:scale-105 "></div>
            <p className="mt-1">Receiver Signature</p>
          </div>
        </div>

        {/* NOTE */}
        <p className="text-xs mt-6">
          <b>Note:</b> The amount once paid is non-refundable in any case whatsoever.
        </p>

        {/* PRINT BUTTON */}
        <div className="text-center mt-6">
          <button
            onClick={() => window.print()}
            className=" bg-red-400 rounded-lg mt-1 ml-2 mr shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            hover:shadow-[0_30px_60px_rgba(0,0,0,0.35)]
            hover:scale-105  "
          >
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
