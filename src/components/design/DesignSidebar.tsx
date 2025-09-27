'use client'
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Upload, 
  Type, 
  Palette, 
  Video, 
  Camera, 
  Download, 
  Crown,
  LogIn,
  ArrowUp,
  Plus,
  Save,
  RotateCcw,
  Settings,
  Trash2,
  Edit3
} from 'lucide-react';

type DesignText = {
  id: string;
  text: string;
  fontSize: number;
  fontFamily: string;
  position: [number, number, number];
};

interface DesignSidebarProps {
  garmentColor: string;
  setGarmentColor: (color: string) => void;
  backgroundColor: string;
  setBackgroundColor: (color: string) => void;
  texts: DesignText[];
  setTexts: (texts: DesignText[]) => void;
  selectedTextId: string | null;
  setSelectedTextId: (id: string | null) => void;
}

const DesignSidebar: React.FC<DesignSidebarProps> = ({
  garmentColor, setGarmentColor,
  backgroundColor, setBackgroundColor,
  texts, setTexts,
  selectedTextId, setSelectedTextId
}) => {
  const [activeTab, setActiveTab] = useState<'front' | 'back'>('front');
  const [fontSize, setFontSize] = useState(12);
  const [fontFamily, setFontFamily] = useState('Inter');
  const [textContent, setTextContent] = useState('');
  
  // Get the currently selected text
  const selectedText = texts.find(text => text.id === selectedTextId);

  // Update editor fields when selected text changes
  useEffect(() => {
    if (selectedText) {
      setTextContent(selectedText.text);
      setFontSize(selectedText.fontSize);
      setFontFamily(selectedText.fontFamily);
    } else {
      setTextContent('');
    }
  }, [selectedText]);

  const addText = () => {
    const id = Date.now().toString();
    const newText: DesignText = { 
      id, 
      text: "New Text", 
      fontSize, 
      fontFamily, 
      position: [0, 1.5, 0] 
    };
    
    setTexts([...texts, newText]);
    setSelectedTextId(id);
    setTextContent("New Text");
  }

  const updateSelectedText = () => {
    if (!selectedTextId) return;
    
    setTexts(texts.map(text => 
      text.id === selectedTextId 
        ? { ...text, text: textContent, fontSize, fontFamily }
        : text
    ));
  }

  const deleteSelectedText = () => {
    if (!selectedTextId) return;
    
    setTexts(texts.filter(text => text.id !== selectedTextId));
    setSelectedTextId(null);
  }

  return (
    <div className="w-80 bg-sidebar border-r border-sidebar-border h-screen overflow-y-auto flex flex-col overflow-x-hidden">
      
      {/* Header */}
      <div className="p-6 bg-gradient-primary">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-background rounded-xl flex items-center justify-center">
            <Upload className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary">Design Studio</h1>
            <p className="text-primary/80 text-sm">Create amazing designs</p>
          </div>
        </div>
      </div>

      {/* Account Card */}
      <Card className="m-4 p-4 bg-sidebar-card border-sidebar-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-sidebar-foreground">Account</h2>
          <Badge variant="secondary" className="bg-success text-success-foreground">
            <Crown className="w-3 h-3 mr-1" />
            Pro
          </Badge>
        </div>
        <div className="flex space-x-2">
          <Button variant="ghost" size="sm" className="flex-1">
            <LogIn className="w-4 h-4 mr-2" />
            Login
          </Button>
          <Button variant="default" size="sm" className="bg-foreground">
            <ArrowUp className="w-4 h-4 mr-1" />
            Upgrade
          </Button>
        </div>
      </Card>

      {/* Text Elements List */}
      {texts.length > 0 && (
        <Card className="m-4 p-4 bg-sidebar-card border-sidebar-border">
          <h2 className="text-sm font-semibold text-sidebar-foreground mb-3">Text Elements</h2>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {texts.map((text) => (
              <div 
                key={text.id}
                className={`p-2 rounded-md cursor-pointer flex items-center justify-between ${
                  selectedTextId === text.id 
                    ? 'bg-primary/20 border border-primary/30' 
                    : 'bg-sidebar-muted hover:bg-sidebar-muted/80'
                }`}
                onClick={() => setSelectedTextId(text.id)}
              >
                <div className="flex items-center">
                  <Type className="w-3 h-3 mr-2 text-sidebar-foreground/70" />
                  <span className="text-xs truncate max-w-[120px]">{text.text}</span>
                </div>
                {selectedTextId === text.id && (
                  <Edit3 className="w-3 h-3 text-primary" />
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Text Editor */}
      {selectedText && (
        <Card className="m-4 p-4 bg-sidebar-card border-sidebar-border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-sidebar-foreground">Edit Text</h2>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-6 w-6 p-0 text-destructive hover:text-destructive/90 hover:bg-destructive/10"
              onClick={deleteSelectedText}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
          
          <div className="space-y-3">
            <Input
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              onBlur={updateSelectedText}
              placeholder="Enter text here"
              className="text-sm h-8"
            />
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-sidebar-foreground mb-1">
                  Font Size
                </label>
                <Input
                  type="number"
                  value={fontSize}
                  onChange={(e) => {
                    const newSize = Number(e.target.value);
                    setFontSize(newSize);
                    if (selectedTextId) {
                      setTexts(texts.map(text => 
                        text.id === selectedTextId 
                          ? { ...text, fontSize: newSize }
                          : text
                      ));
                    }
                  }}
                  min="8"
                  max="72"
                  className="text-sm h-8"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-sidebar-foreground mb-1">
                  Font Family
                </label>
                <select 
                  value={fontFamily}
                  onChange={(e) => {
                    const newFont = e.target.value;
                    setFontFamily(newFont);
                    if (selectedTextId) {
                      setTexts(texts.map(text => 
                        text.id === selectedTextId 
                          ? { ...text, fontFamily: newFont }
                          : text
                      ));
                    }
                  }}
                  className="w-full h-8 text-xs border border-sidebar-border rounded bg-sidebar-card outline-none focus:ring-2 focus:ring-primary px-2"
                >
                  <option value="Inter">Inter</option>
                  <option value="Roboto">Roboto</option>
                  <option value="Arial">Arial</option>
                  <option value="Helvetica">Helvetica</option>
                  <option value="Times New Roman">Times New Roman</option>
                </select>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Advanced Controls */}
      <Card className="m-4 p-4 bg-sidebar-card border-sidebar-border">
        <div className="flex items-center space-x-2 mb-4">
          <Settings className="w-4 h-4 text-sidebar-foreground" />
          <h2 className="text-sm font-semibold text-sidebar-foreground">Advanced Controls</h2>
        </div>
        
        <div className="space-y-4">
          {/* Garment Color */}
          <div>
            <label className="block text-xs font-medium text-sidebar-foreground mb-2">
              Garment Color
            </label>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <input 
                  type="color" 
                  value={garmentColor}
                  onChange={(e) => setGarmentColor(e.target.value)}
                  className="w-10 h-10 rounded-lg border-2 border-sidebar-border cursor-pointer overflow-hidden"
                />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-transparent to-black/10 pointer-events-none" />
              </div>
              <div className="flex-1">
                <code className="text-xs bg-sidebar-muted px-2 py-1 rounded text-sidebar-foreground">
                  {garmentColor}
                </code>
              </div>
            </div>
          </div>

          {/* Background Color */}
          <div>
            <label className="block text-xs font-medium text-sidebar-foreground mb-2">
              Background
            </label>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <input 
                  type="color" 
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="w-10 h-10 rounded-lg border-2 border-sidebar-border cursor-pointer overflow-hidden"
                />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-transparent to-black/10 pointer-events-none" />
              </div>
              <div className="flex-1">
                <code className="text-xs bg-sidebar-muted px-2 py-1 rounded text-sidebar-foreground">
                  {backgroundColor}
                </code>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start" size="sm">
            <Video className="w-4 h-4 mr-2" />
            Animation 4K
            <Badge variant="secondary" className="ml-auto">Premium</Badge>
          </Button>
          <Button variant="outline" className="w-full justify-start" size="sm">
            <Camera className="w-4 h-4 mr-2" />
            Camera Animation 4K
            <Badge variant="secondary" className="ml-auto">Premium</Badge>
          </Button>
        </div>

        <Separator className="my-4" />

        <Button className="w-full bg-foreground" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export Design
        </Button>
      </Card>

      {/* Design Tools */}
      <Card className="m-4 p-4 bg-sidebar-card border-sidebar-border">
        <div className="flex items-center space-x-2 mb-4">
          <Type className="w-4 h-4 text-sidebar-foreground" />
          <h2 className="text-sm font-semibold text-sidebar-foreground">Design Tools</h2>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <Button variant="outline" size="sm" className="justify-start" onClick={addText}>
            <Plus className="w-4 h-4 mr-1" />
            Add Text
          </Button>
          <div className="flex space-x-1">
            <input 
              type="number" 
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-12 h-8 text-xs text-center border border-sidebar-border rounded bg-sidebar-card outline-none focus:ring-2 focus:ring-primary"
              min="8"
              max="72"
            />
            <select 
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
              className="flex-1 h-8 text-xs border border-sidebar-border rounded bg-sidebar-card outline-none focus:ring-2 focus:ring-primary px-2"
            >
              <option value="Inter">Inter</option>
              <option value="Roboto">Roboto</option>
              <option value="Arial">Arial</option>
              <option value="Helvetica">Helvetica</option>
              <option value="Times New Roman">Times New Roman</option>
            </select>
          </div>
        </div>

        <Button variant="outline" className="w-full mb-4 justify-start" size="sm">
          <Upload className="w-4 h-4 mr-2" />
          Upload Design
        </Button>

        <div className="grid grid-cols-3 gap-1">
          <Button variant="ghost" size="sm" className="text-xs">
            <Save className="w-3 h-3 mr-1" />
            Save
          </Button>
          <Button variant="ghost" size="sm" className="text-xs">
            <Palette className="w-3 h-3 mr-1" />
            Load
          </Button>
          <Button variant="ghost" size="sm" className="text-xs">
            <RotateCcw className="w-3 h-3 mr-1" />
            Reset
          </Button>
        </div>
      </Card>

      {/* Position Guide */}
      <Card className="m-4 mt-auto p-4 bg-sidebar-card border-sidebar-border">
        <h2 className="text-sm font-semibold text-sidebar-foreground mb-4 tracking-wide">
          POSITION GUIDE
        </h2>
        <div className="grid grid-cols-2 gap-2">
          <Button 
            variant={activeTab === 'front' ? 'default' : 'outline'}
            className={`font-medium ${activeTab === 'front' ? 'bg-gradient-primary shadow-glow' : 'border-sidebar-border'}`}
            onClick={() => setActiveTab('front')}
            size="sm"
          >
            FRONT
          </Button>
          <Button 
            variant={activeTab === 'back' ? 'default' : 'outline'}
            className={`font-medium ${activeTab === 'back' ? 'bg-gradient-primary shadow-glow' : 'border-sidebar-border'}`}
            onClick={() => setActiveTab('back')}
            size="sm"
          >
            BACK
          </Button>
        </div>
      </Card>

      <div className="h-4" />
    </div>
  )
}

export default DesignSidebar;