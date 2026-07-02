import React from "react";
import { useState } from "react";

function NextQuestion() {}

function cards() {
  return (
    <div>
      
      <div className="p-4 pl-8"></div>
    </div>
  );
}

export default function QnADispaly() {
  return (
    <div className="flex w-screen h-screen justify-center items-center">
      <div className="w-xl h-96 flex justify-center bg-amber-300 border-4 border-amber-600 rounded-2xl">
        <div className="w-full">
          <div className="text-3xl pt-8 text-orange-900 font-bold flex justify-center">
            <h1>Question</h1>
          </div>
          <div className="frm p-8">
            <div className="font-semibold pl-4 text-xl">
        What is the capital of India
      </div>
      <div className="pl-4 text-xl">
      <input type="radio" /> Delhi
      
      </div>
            <div className="flex  pt-4">
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
