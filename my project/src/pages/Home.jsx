






import React from 'react';

const Home = () => {
  return (
    <div className="flex flex-col bg-white font-sans min-h-screen w-full">
      
      {/* 1. Header Section (Account Settings) */}
      <div className="pt-8 pb-4 px-6 border-b border-gray-100">
        <h3 className="text-gray-500 text-[13px] font-medium">
          Account Settings
        </h3>
      </div>

      {/* 2. Profile Info Section */}
      <div className="px-6 pt-10">
        <div className="flex items-start gap-4">
          
          {/* Profile Photo with Icon */}
          <div className="relative shrink-0">
            <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-100">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rishabh" 
                alt="profile" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Small camera/purple icon exactly like design */}
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-indigo-600 rounded-full border-2 border-white flex items-center justify-center">
               <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
          </div>

          {/* Name & Email */}
          <div className="flex flex-col pt-1">
            <h2 className="text-sm font-bold text-gray-900">
              Rishabh Tiwari
            </h2>
            <p className="text-gray-400 text-[11px] font-medium">
              rishabh.tiwari@gmail.com
            </p>
          </div>
        </div>

        {/* 3. Description Paragraph */}
        <div className="mt-8 pr-10">
          <p className="text-gray-500 text-[11px] leading-relaxed text-left">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, 
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore 
            Magna Aliquyam Erat, Sed Diam.
          </p>
        </div>
      </div>

      {/* 4. Bottom Dashed Area (As seen in image) */}
      <div className="mt-12 flex-grow border-t border-dashed border-gray-200">
      </div>
      
    </div>
  );
};

export default Home;