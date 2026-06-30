import React from "react";

function QnADispaly() {
  return (
    <div className="flex w-screen h-screen justify-center items-center">
      <div className="w-xl h-96 flex justify-center bg-amber-300 border-4 border-amber-600 rounded-2xl">
        <div className="w-full">
          <div className="text-3xl pt-8 text-orange-900 font-bold flex justify-center">
            <h1>Question</h1>
          </div>
          <div className="frm p-8">
            <div className="font-semibold pl-4 text-xl">1) This is where the question will come</div>
          <div className="p-4 pl-8">
            <ol className="text-xl">
              <li>Options 1</li>
              <li>Options 2</li>
              <li>Options 3</li>
              <li>Options 4</li>
            </ol>
          </div>
          <div className="flex justify-center pt-4">
            <button className="bg-amber-900 hover:bg-amber-700 text-white font-bold py-2 px-4  rounded-full">This will be the Button</button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QnADispaly;
