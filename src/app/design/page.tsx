'use client'
import DesignNavbar from '@/components/design/DesignNavbar'
import ModelCanvas, { DesignText } from '@/components/design/ModelCanvas'
import DesignSidebar from '@/components/design/DesignSidebar'
import React, { useState } from 'react'

const Page = () => {
    const [garmentColor, setGarmentColor] = useState("#ffffff");
    const [backgroundColor, setBackgroundColor] = useState("#3c4248");

    const [texts, setTexts] = useState<DesignText[]>([]);
    const [selectedTextId, setSelectedTextId] = useState<string | null>(null);

    return (
        <div className="min-h-screen w-full flex bg-gradient-to-b from-[#4b4b55] to-[#2f2f36]">
            <div className="flex-1 flex flex-col">
                <DesignNavbar />
                <ModelCanvas
                    garmentColor={garmentColor}
                    backgroundColor={backgroundColor}
                    texts={texts}
                    setTexts={setTexts}
                    selectedTextId={selectedTextId}
                    setSelectedTextId={setSelectedTextId}
                />
            </div>
            <DesignSidebar
                garmentColor={garmentColor}
                setGarmentColor={setGarmentColor}
                backgroundColor={backgroundColor}
                setBackgroundColor={setBackgroundColor}
                texts={texts}
                setTexts={setTexts}
                selectedTextId={selectedTextId}
                setSelectedTextId={setSelectedTextId}
            />
        </div>
    )
}

export default Page