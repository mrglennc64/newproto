"use client";

import { useState, useEffect, useRef } from "react";
import {
  Search, Filter, TrendingUp, Music, Users, Globe, DollarSign, Clock, Award, Shield, Zap, Star, Eye, Heart, Share2, TrendingDown, BarChart3, Tag, Calendar, MapPin, Upload, CheckCircle, AlertCircle, ArrowLeft, FileText, Download, FileSpreadsheet, Loader2, X, ArrowUpRight, RefreshCw, Play, Pause, Server, Network, Lock, Sparkles, Layers, GitBranch, Cloud, ShieldCheck, CpuIcon, Activity, Lightbulb, Rocket, GraduationCap, ExternalLink, Github, Book, Mail, Home, Settings, Bell, User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

function InteractiveDemo() {
  const [tab, setTab] = useState<'spotify' | 'stim'>('spotify');
  const [contributors, setContributors] = useState<Contributor[]>(CONFIG.SAMPLE_DATA.spotify.data);
  const [editing, setEditing] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState<string>("");

  useEffect(() => {
    setContributors(CONFIG.SAMPLE_DATA[tab].data);
    setEditing(null);
    setInputValue("");
  }, [tab]);

  const handleEdit = (idx: number) => {
    setEditing(idx);
    setInputValue(contributors[idx].percentage.toString());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value.replace(/[^0-9.]/g, ""));
  };

  const handleSave = (idx: number) => {
    const val = Math.max(0, Math.min(100, parseFloat(inputValue) || 0));
    const updated = contributors.map((c, i) => i === idx ? { ...c, percentage: val } : c);
    setContributors(updated);
    setEditing(null);
    setInputValue("");
  };

  const total = contributors.reduce((sum, c) => sum + c.percentage, 0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-white py-8">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Zap className="w-6 h-6 text-yellow-500" />
            SMPT Interactive Demo
          </CardTitle>
          <CardDescription>
            Simulate a real-world royalty split and edit shares live. Powered by SMPT smart contracts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={tab} onValueChange={v => setTab(v as 'spotify' | 'stim')}>
            <TabsList className="mb-4">
              <TabsTrigger value="spotify">Spotify Streaming</TabsTrigger>
              <TabsTrigger value="stim">STIM Performance</TabsTrigger>
            </TabsList>
            <TabsContent value="spotify">
              <RoyaltyTable contributors={contributors} editing={editing} inputValue={inputValue} onEdit={handleEdit} onInputChange={handleInputChange} onSave={handleSave} total={total} />
            </TabsContent>
            <TabsContent value="stim">
              <RoyaltyTable contributors={contributors} editing={editing} inputValue={inputValue} onEdit={handleEdit} onInputChange={handleInputChange} onSave={handleSave} total={total} />
            </TabsContent>
          </Tabs>
          <div className="mt-6 flex flex-col items-center">
            <Badge variant={total === 100 ? "default" : "destructive"} className="mb-2">
              {total === 100 ? "Total: 100% (Valid Split)" : `Total: ${total}% (Must be 100%)`}
            </Badge>
            <div className="text-xs text-gray-500">Contract: <a href={`https://etherscan.io/address/${CONFIG.LIVE_CONTRACT}`} target="_blank" rel="noopener noreferrer" className="underline">{CONFIG.LIVE_CONTRACT}</a></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RoyaltyTable({ contributors, editing, inputValue, onEdit, onInputChange, onSave, total }: {
  contributors: Contributor[];
  editing: number | null;
  inputValue: string;
  onEdit: (idx: number) => void;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSave: (idx: number) => void;
  total: number;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border text-left text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Wallet</th>
            <th className="p-2">%</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {contributors.map((c, idx) => (
            <tr key={c.wallet} className="border-b">
              <td className="p-2 font-medium">{c.name}</td>
              <td className="p-2">{c.role}</td>
              <td className="p-2"><span className="font-mono text-xs">{c.wallet.slice(0, 6)}...{c.wallet.slice(-4)}</span></td>
              <td className="p-2">
                {editing === idx ? (
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    value={inputValue}
                    onChange={onInputChange}
                    className="w-16"
                  />
                ) : (
                  <span>{c.percentage}%</span>
                )}
              </td>
              <td className="p-2">
                {editing === idx ? (
                  <Button size="sm" onClick={() => onSave(idx)} variant="secondary">Save</Button>
                ) : (
                  <Button size="sm" onClick={() => onEdit(idx)} variant="outline">Edit</Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InteractiveDemo;

interface Contributor {
  name: string;
  percentage: number;
  role: string;
  wallet: string;
}

interface SampleData {
  name: string;
  data: Contributor[];
}

const CONFIG = {
  LIVE_CONTRACT: '0xAa19bFC7Bd852efe49ef31297bB082FB044B2ea4',
  COLORS: [
    '#FF6B35', '#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', 
    '#EC4899', '#14B8A6', '#8B0000', '#4B0082', '#2E8B57'
  ],
  SAMPLE_DATA: {
    spotify: {
      name: 'Spotify Streaming Royalties - Q4 2024',
      data: [
        { name: 'John Artist', percentage: 40, role: 'Producer', wallet: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb' },
        { name: 'Jane Vocalist', percentage: 25, role: 'Vocalist', wallet: '0x5555763613a12D8F3e73be831DFf8598089d3dCa' },
        { name: 'Bob Writer', percentage: 20, role: 'Writer', wallet: '0x1111116d37f7F15e7390018992Bac791619c8E0' },
        { name: 'Alice Musician', percentage: 10, role: 'Musician', wallet: '0x8888842BC29a352b91Dc1b16d3Dc9d2d49b2d7c' },
        { name: 'Charlie Publisher', percentage: 5, role: 'Publisher', wallet: '0x9999965dD7B1B07d37E5FBF0a7e07D8b48cf4a5' }
      ]
    },
    stim: {
      name: 'STIM Performance Royalties - December 2024',
      data: [
        { name: 'Svensk Artist AB', percentage: 35, role: 'Performing Rights', wallet: '0x333333a3b844Bc9e7595f0bEb619c8E0d49b2d7c' },
        { name: 'Nordic Records', percentage: 25, role: 'Label Share', wallet: '0x444444Cc6634C0532925a3b844Bc9e7595f0bEb' },
        { name: 'Stockholm Publishing', percentage: 20, role: 'Publisher', wallet: '0x5555556d37f7F15e7390018992Bac791619c8E0' },
        { name: 'Anna Composer', percentage: 15, role: 'Composer', wallet: '0x6666663613a12D8F3e73be831DFf8598089d3dCa' },
        { name: 'Studio Production', percentage: 5, role: 'Production', wallet: '0x7777775dD7B1B07d37E5FBF0a7e07D8b48cf4a5' }
      ]
    }
  }
};


