'use client'
import React from 'react'
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { useRouter } from 'next/navigation';
interface Avatar {
  imageUrl: string;
  profileUrl: string;
}

const HeroSection = () => {
    const router = useRouter();
  // Define avatars as Avatar objects - you can replace these with actual avatar images
  const avatars: Avatar[] = [
    {
      imageUrl: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=face",
      profileUrl: "#"
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face", 
      profileUrl: "#"
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
      profileUrl: "#"
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      profileUrl: "#"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Content */}
      <div className="flex flex-col lg:flex-row items-center justify-between px-8 py-16 max-w-7xl mx-auto">
        {/* Left Content */}
        <div className="flex-1 lg:pr-16 mb-12 lg:mb-0">
          {/* Avatar circles with user count */}
          <div className="flex items-center mb-8">
            <AvatarCircles numPeople={120000} avatarUrls={avatars} />
            <div className="ml-4">
              <p className="text-gray-600">
                Join <span className="font-semibold text-gray-900">120,000+</span> brands<br />
                already designing in 3D.
              </p>
            </div>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            3D Animated<br />
            Mockups in<br />
            Seconds.
          </h1>

          {/* Subtext */}
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Transform your 2D designs into stunning 3D –<br />
            complete with <span className="font-semibold">wind effects, walking animations,</span><br />
            and seamless <span className="font-semibold">video exports.</span>
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button onClick={() => router.push("/design")} className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors">
              Get Started
            </button>
            <p className="text-gray-500">No sign up required!</p>
          </div>
        </div>

        {/* Right Content - 3D T-shirt mockup */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="bg-gray-900 rounded-3xl p-12 max-w-md">
            <div className="relative">
              {/* T-shirt mockup placeholder - replace with actual 3D model or image */}
              <div className="w-80 h-96 bg-white rounded-2xl shadow-2xl flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="text-center">
                  <div className="w-64 h-80 bg-white rounded-lg shadow-lg mx-auto mb-4 flex items-center justify-center">
                    <div className="text-gray-400">
                      {/* Japanese-style design placeholder */}
                      <div className="w-48 h-64 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                        <span className="text-sm">3D T-shirt Preview</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;