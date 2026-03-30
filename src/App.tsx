import { useState } from 'react';
import { 
  Settings, 
  Smartphone, 
  Monitor, 
  Database, 
  Camera, 
  Type, 
  CheckSquare, 
  AlignLeft, 
  Image as ImageIcon,
  MapPin,
  Gift,
  BarChart3,
  Layers,
  ArrowRight,
  Check,
  GripVertical,
  Eye,
  FileText,
  Download,
  RefreshCw,
  Plus,
  Navigation
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

// Hero Section Component
function HeroSection() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white flex items-center justify-center relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <Badge className="mb-6 bg-blue-500/20 text-blue-300 border-blue-500/30 px-4 py-1.5 text-sm">
            SYSTEM OVERVIEW
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent">
            Survey System
          </h1>
          <p className="text-2xl md:text-3xl text-blue-200 mb-4 font-light">
            Interface Summary
          </p>
          <p className="text-lg text-slate-400 mb-12">
            Hệ thống khảo sát điểm bán - Tổng quan giao diện
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="p-6 text-center">
                <Settings className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                <h3 className="text-lg font-semibold mb-2">System Config</h3>
                <p className="text-sm text-slate-400">Cấu hình khảo sát</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="p-6 text-center">
                <Monitor className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                <h3 className="text-lg font-semibold mb-2">Web Interface</h3>
                <p className="text-sm text-slate-400">Kết quả hiển thị</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="p-6 text-center">
                <Smartphone className="w-12 h-12 mx-auto mb-4 text-green-400" />
                <h3 className="text-lg font-semibold mb-2">Mobile App</h3>
                <p className="text-sm text-slate-400">Ghi nhận dữ liệu</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-12 flex justify-center gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Khám phá hệ thống <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// System Configuration Section
function SystemConfigSection() {
  const questions = [
    { id: 1, name: 'Chụp ảnh tổng quan', type: 'Image', required: true, status: 'active' },
    { id: 2, name: 'Tổng số lượng bàn', type: 'Number', required: true, status: 'active' },
    { id: 3, name: 'Số lượng bàn có khách', type: 'Number', required: true, status: 'active' },
    { id: 4, name: 'Bán rượu PRVN', type: 'Number', required: false, status: 'active' },
    { id: 5, name: 'Bán rượu khác', type: 'Number', required: false, status: 'active' },
    { id: 6, name: 'Ghi chú', type: 'Text', required: false, status: 'active' },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-blue-100 text-blue-700">SYSTEM CONFIG</Badge>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">System Configuration</h2>
          <p className="text-xl text-slate-600">Cấu hình khảo sát điểm bán</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configuration Panel */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Settings className="w-6 h-6" />
                    <CardTitle>Question Management</CardTitle>
                  </div>
                  <Button variant="secondary" size="sm">
                    <Plus className="w-4 h-4 mr-1" /> Thêm câu hỏi
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[400px]">
                  <div className="p-4 space-y-3">
                    {questions.map((q, index) => (
                      <div key={q.id} className="flex items-center gap-4 p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
                        <GripVertical className="w-5 h-5 text-slate-400 cursor-move" />
                        <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{q.name}</span>
                            {q.required && <Badge variant="destructive" className="text-xs">Bắt buộc</Badge>}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {q.type === 'Image' && <ImageIcon className="w-3 h-3 mr-1" />}
                              {q.type === 'Number' && <BarChart3 className="w-3 h-3 mr-1" />}
                              {q.type === 'Text' && <Type className="w-3 h-3 mr-1" />}
                              {q.type}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <Switch checked={q.status === 'active'} />
                            <span className="text-sm text-slate-600">{q.status === 'active' ? 'Active' : 'Inactive'}</span>
                          </div>
                          <Button variant="ghost" size="icon">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Feature Cards */}
          <div className="space-y-4">
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Layers className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Question Types</h4>
                    <p className="text-sm text-slate-600 mt-1">Image, Number, Text, Select, Check</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckSquare className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Status Control</h4>
                    <p className="text-sm text-slate-600 mt-1">Allow/Next Question/Get GPS</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <GripVertical className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Order Management</h4>
                    <p className="text-sm text-slate-600 mt-1">Drag & Drop reordering</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

// Question Types Section
function QuestionTypesSection() {
  const questionTypes = [
    {
      icon: <AlignLeft className="w-8 h-8" />,
      title: 'Chọn một - Select',
      description: 'Dropdown selection with single choice',
      color: 'bg-blue-500',
      example: 'Chọn loại hình kinh doanh'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Nhập số nguyên - Number',
      description: 'Integer input for quantitative data',
      color: 'bg-green-500',
      example: 'Tổng số lượng bàn: 20'
    },
    {
      icon: <CheckSquare className="w-8 h-8" />,
      title: 'Chọn Có Không - Check',
      description: 'Boolean checkbox for Yes/No questions',
      color: 'bg-purple-500',
      example: 'Có bán rượu PRVN không?'
    },
    {
      icon: <Type className="w-8 h-8" />,
      title: 'Nhập nội dung - Text',
      description: 'Free text input for comments',
      color: 'bg-orange-500',
      example: 'Ghi chú bổ sung...'
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: 'Chụp hình - Image',
      description: 'Photo capture with gallery support',
      color: 'bg-red-500',
      example: 'Chụp ít nhất 2 hình'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-purple-100 text-purple-700">QUESTION MASTER</Badge>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Question Master Types</h2>
          <p className="text-xl text-slate-600">Các loại câu hỏi hỗ trợ</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {questionTypes.map((type, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-blue-200">
              <CardContent className="p-6">
                <div className={`${type.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  {type.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{type.title}</h3>
                <p className="text-slate-600 mb-4">{type.description}</p>
                <div className="bg-slate-100 rounded-lg p-3">
                  <p className="text-sm text-slate-500 italic">{type.example}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Gift Registration Section
function GiftRegistrationSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-amber-100 text-amber-700">GIFT CONFIG</Badge>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Gift Registration</h2>
          <p className="text-xl text-slate-600">Cấu hình ghi nhận quà tặng</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Gift Config Form */}
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
              <div className="flex items-center gap-3">
                <Gift className="w-6 h-6" />
                <CardTitle>Cấu hình quà tặng</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label>Tên quà tặng</Label>
                <Input placeholder="Nhập tên quà tặng..." defaultValue="Quà tặng khuyến mãi T3" />
              </div>
              
              <div className="space-y-2">
                <Label>Mô tả</Label>
                <Textarea placeholder="Mô tả chi tiết..." defaultValue="Quà tặng dành cho điểm bán đạt chỉ tiêu tháng 3" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Giá trị (VNĐ)</Label>
                  <Input type="number" defaultValue="500000" />
                </div>
                <div className="space-y-2">
                  <Label>Số lượng tối thiểu</Label>
                  <Input type="number" defaultValue="1" />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Camera className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">Data Image</span>
                  </div>
                  <Badge className="bg-red-100 text-red-700">Min: 2 photos</Badge>
                </div>
                <p className="text-sm text-slate-600">Yêu cầu chụp ảnh thông tin khách hàng và ảnh chụp cùng khách</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <span className="font-medium">GPS Tracking</span>
                  </div>
                  <Switch checked={true} />
                </div>
                <p className="text-sm text-slate-600">Tự động ghi nhận vị trí khi đăng ký quà</p>
              </div>
              
              <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-500">
                <Check className="w-4 h-4 mr-2" /> Lưu cấu hình
              </Button>
            </CardContent>
          </Card>

          {/* Feature List */}
          <div className="space-y-6">
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Camera className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Data Image</h4>
                    <p className="text-slate-600">Min: 2 photos required - Ảnh thông tin khách hàng và ảnh chụp cùng khách</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <FileText className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Description</h4>
                    <p className="text-slate-600">Detailed instructions cho việc đăng ký và ghi nhận quà tặng</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    <BarChart3 className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Data Value</h4>
                    <p className="text-slate-600">Validation rules cho giá trị quà tặng và số lượng</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-orange-500">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-100 rounded-xl">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">GPS Tracking</h4>
                    <p className="text-slate-600">Location capture - Tự động ghi nhận tọa độ khi đăng ký</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

// Web Interface - Survey Results Section
function WebInterfaceSection() {
  const surveyData = {
    totalTables: 20,
    occupiedTables: 5,
    prvnSales: 1,
    otherSales: 0
  };

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-purple-500/20 text-purple-300 border-purple-500/30">WEB DASHBOARD</Badge>
          <h2 className="text-4xl font-bold mb-4">Web Interface</h2>
          <p className="text-xl text-slate-400">Kết quả hiển thị dữ liệu khảo sát</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Survey Results */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="border-b border-slate-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-6 h-6 text-blue-400" />
                    <CardTitle className="text-white">Survey Results</CardTitle>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="border-slate-600">
                      <Download className="w-4 h-4 mr-1" /> Export
                    </Button>
                    <Button variant="outline" size="sm" className="border-slate-600">
                      <RefreshCw className="w-4 h-4 mr-1" /> Refresh
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold">{surveyData.totalTables}</div>
                    <div className="text-sm text-blue-200 mt-1">Tổng số lượng bàn</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold">{surveyData.occupiedTables}</div>
                    <div className="text-sm text-green-200 mt-1">Bàn có khách</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold">{surveyData.prvnSales}</div>
                    <div className="text-sm text-purple-200 mt-1">Bán rượu PRVN</div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold">{surveyData.otherSales}</div>
                    <div className="text-sm text-orange-200 mt-1">Bán rượu khác</div>
                  </div>
                </div>

                {/* Survey Info */}
                <div className="bg-slate-700/50 rounded-xl p-4">
                  <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Database className="w-5 h-5 text-blue-400" />
                    Survey Info
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <span className="text-slate-400 text-sm">Survey ID:</span>
                      <p className="font-mono text-lg">242</p>
                    </div>
                    <div>
                      <span className="text-slate-400 text-sm">Layout:</span>
                      <p className="text-lg">Layout 1 - Do it 1 time</p>
                    </div>
                    <div>
                      <span className="text-slate-400 text-sm">Timestamp:</span>
                      <p className="font-mono text-lg">2025-03-09 22:34:39</p>
                    </div>
                  </div>
                </div>

                {/* Images Preview */}
                <div className="mt-6">
                  <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-blue-400" />
                    Captured Images
                  </h4>
                  <div className="grid grid-cols-4 gap-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="aspect-square bg-slate-700 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-600 hover:border-blue-500 transition-colors cursor-pointer">
                        <Camera className="w-8 h-8 text-slate-500" />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start border-slate-600">
                  <Eye className="w-4 h-4 mr-2" /> Xem chi tiết
                </Button>
                <Button variant="outline" className="w-full justify-start border-slate-600">
                  <Download className="w-4 h-4 mr-2" /> Tải báo cáo
                </Button>
                <Button variant="outline" className="w-full justify-start border-slate-600">
                  <FileText className="w-4 h-4 mr-2" /> In phiếu
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-lg">Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-slate-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-slate-500" />
                </div>
                <div className="mt-3 text-sm text-slate-400">
                  <p>GPS: 10.762622, 106.660172</p>
                  <p>Accuracy: ±5m</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

// Mobile App Demo Section
function MobileAppSection() {
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    totalTables: '',
    occupiedTables: '',
    prvnSales: '',
    otherSales: '',
    notes: ''
  });

  const handleCapture = () => {
    if (capturedImages.length < 4) {
      setCapturedImages([...capturedImages, `img_${capturedImages.length + 1}`]);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-green-100 text-green-700">MOBILE APP</Badge>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Mobile App</h2>
          <p className="text-xl text-slate-600">Giao diện ứng dụng ghi nhận dữ liệu</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Mobile Frame */}
          <div className="flex justify-center">
            <div className="mobile-frame w-[320px] h-[640px] shadow-2xl">
              {/* Mobile Header */}
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4 pt-8">
                <div className="flex items-center justify-between">
                  <ArrowRight className="w-5 h-5 rotate-180" />
                  <span className="font-semibold">Khảo sát điểm bán</span>
                  <div className="w-5"></div>
                </div>
                <div className="flex items-center gap-2 mt-2 text-sm text-green-100">
                  <MapPin className="w-4 h-4" />
                  <span>GPS: Đã bật</span>
                </div>
              </div>

              {/* Mobile Content */}
              <ScrollArea className="h-[calc(100%-120px)]">
                <div className="p-4 space-y-4">
                  {/* Photo Capture Section */}
                  <div className="bg-white rounded-xl shadow-sm border p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-semibold text-sm">
                        3191
                      </div>
                      <span className="font-medium">Chụp ảnh tổng quan</span>
                    </div>
                    <p className="text-sm text-slate-500 mb-3">
                      Chụp ít nhất 2 hình (ảnh thông tin khách hàng và ảnh chụp cùng khách)
                    </p>
                    
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {[0, 1, 2, 3].map((i) => (
                        <div 
                          key={i} 
                          onClick={handleCapture}
                          className={`aspect-square rounded-lg flex items-center justify-center border-2 border-dashed cursor-pointer transition-colors ${
                            capturedImages.length > i 
                              ? 'bg-green-100 border-green-500' 
                              : 'bg-slate-50 border-slate-300 hover:border-green-500'
                          }`}
                        >
                          {capturedImages.length > i ? (
                            <Check className="w-6 h-6 text-green-600" />
                          ) : (
                            <Camera className="w-6 h-6 text-slate-400" />
                          )}
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Camera className="w-4 h-4 mr-1" /> Chụp
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <ImageIcon className="w-4 h-4 mr-1" /> Thư viện
                      </Button>
                    </div>
                  </div>

                  {/* Number Inputs */}
                  <div className="bg-white rounded-xl shadow-sm border p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      <span className="font-medium">Number Inputs</span>
                    </div>
                    <p className="text-sm text-slate-500 mb-3">Quantitative data collection</p>
                    
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm">Tổng số lượng bàn</Label>
                        <Input 
                          type="number" 
                          placeholder="0"
                          value={formData.totalTables}
                          onChange={(e) => setFormData({...formData, totalTables: e.target.value})}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm">Số lượng bàn có khách</Label>
                        <Input 
                          type="number" 
                          placeholder="0"
                          value={formData.occupiedTables}
                          onChange={(e) => setFormData({...formData, occupiedTables: e.target.value})}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm">Bán rượu PRVN</Label>
                        <Input 
                          type="number" 
                          placeholder="0"
                          value={formData.prvnSales}
                          onChange={(e) => setFormData({...formData, prvnSales: e.target.value})}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm">Bán rượu khác</Label>
                        <Input 
                          type="number" 
                          placeholder="0"
                          value={formData.otherSales}
                          onChange={(e) => setFormData({...formData, otherSales: e.target.value})}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="bg-white rounded-xl shadow-sm border p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-700 font-semibold text-sm">
                        3194
                      </div>
                      <span className="font-medium">Ghi chú</span>
                    </div>
                    <Textarea 
                      placeholder="Nhập nội dung ghi chú bổ sung về khảo sát..."
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      className="mt-1"
                    />
                  </div>
                </div>
              </ScrollArea>

              {/* Mobile Footer */}
              <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-4">
                <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600">
                  <Check className="w-4 h-4 mr-2" /> Gửi khảo sát
                </Button>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4">Tính năng ứng dụng</h3>
              <p className="text-slate-600 mb-6">
                Ứng dụng mobile được thiết kế tối ưu cho việc ghi nhận dữ liệu khảo sát tại hiện trường
              </p>
            </div>

            <div className="space-y-4">
              <Card className="border-l-4 border-l-green-500">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Camera className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Photo Capture</h4>
                      <p className="text-sm text-slate-600">Chụp ảnh trực tiếp hoặc chọn từ thư viện</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Number Inputs</h4>
                      <p className="text-sm text-slate-600">Nhập dữ liệu định lượng nhanh chóng</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-500">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Type className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Text Notes</h4>
                      <p className="text-sm text-slate-600">Ghi chú bổ sung chi tiết</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <MapPin className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">GPS Tracking</h4>
                      <p className="text-sm text-slate-600">Tự động ghi nhận vị trí</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-cyan-500">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-cyan-100 rounded-lg">
                      <RefreshCw className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Real-time Sync</h4>
                      <p className="text-sm text-slate-600">Đồng bộ dữ liệu tức thì</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// System Architecture Section
function SystemArchitectureSection() {
  const features = [
    { icon: <Layers className="w-6 h-6" />, label: '5+', sublabel: 'Question Types', color: 'bg-blue-500' },
    { icon: <MapPin className="w-6 h-6" />, label: '100%', sublabel: 'GPS Tracking', color: 'bg-green-500' },
    { icon: <RefreshCw className="w-6 h-6" />, label: 'Real-time', sublabel: 'Data Sync', color: 'bg-purple-500' },
    { icon: <Smartphone className="w-6 h-6" />, label: 'Multi', sublabel: 'Platform', color: 'bg-orange-500' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-slate-100 text-slate-700">ARCHITECTURE</Badge>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">System Architecture</h2>
          <p className="text-xl text-slate-600">Kiến trúc hệ thống khảo sát</p>
        </div>

        {/* Architecture Diagram */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Admin Config */}
            <Card className="border-2 border-blue-200 hover:border-blue-400 transition-colors">
              <CardHeader className="bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-2xl mx-auto mb-4">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-center">Admin Config</CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <p className="text-slate-600 mb-4">Question Master setup</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" /> Image
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <BarChart3 className="w-3 h-3" /> Number
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Type className="w-3 h-3" /> Text
                  </Badge>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <span className="text-sm font-medium text-blue-600">Configure</span>
                </div>
              </CardContent>
            </Card>

            {/* Mobile App */}
            <Card className="border-2 border-green-200 hover:border-green-400 transition-colors">
              <CardHeader className="bg-gradient-to-br from-green-50 to-green-100">
                <div className="flex items-center justify-center w-16 h-16 bg-green-500 rounded-2xl mx-auto mb-4">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-center">Mobile App</CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <p className="text-slate-600 mb-4">Data collection interface</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Camera className="w-3 h-3" /> Camera
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> GPS
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <RefreshCw className="w-3 h-3" /> Sync
                  </Badge>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <span className="text-sm font-medium text-green-600">Collect</span>
                </div>
              </CardContent>
            </Card>

            {/* Web Dashboard */}
            <Card className="border-2 border-purple-200 hover:border-purple-400 transition-colors">
              <CardHeader className="bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="flex items-center justify-center w-16 h-16 bg-purple-500 rounded-2xl mx-auto mb-4">
                  <Monitor className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-center">Web Dashboard</CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <p className="text-slate-600 mb-4">Results & Analytics</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Eye className="w-3 h-3" /> View
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Download className="w-3 h-3" /> Export
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <FileText className="w-3 h-3" /> Report
                  </Badge>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <span className="text-sm font-medium text-purple-600">Display</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Connection Arrows */}
          <div className="hidden md:flex justify-center items-center gap-4 mb-12">
            <div className="flex items-center gap-2 text-slate-400">
              <div className="w-24 h-0.5 bg-gradient-to-r from-blue-400 to-green-400"></div>
              <ArrowRight className="w-5 h-5 text-green-400" />
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <div className="w-24 h-0.5 bg-gradient-to-r from-green-400 to-purple-400"></div>
              <ArrowRight className="w-5 h-5 text-purple-400" />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mx-auto mb-3`}>
                    {feature.icon}
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{feature.label}</div>
                  <div className="text-sm text-slate-500">{feature.sublabel}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer Section
function FooterSection() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Thank You</h2>
          <p className="text-xl text-slate-400 mb-2">Hệ thống khảo sát điểm bán</p>
          <p className="text-lg text-slate-500 mb-8">Survey Point System</p>
          
          <div className="flex justify-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <span className="text-blue-400 text-sm">@</span>
              </div>
              <span>contact@survey-system.com</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Navigation className="w-4 h-4 text-green-400" />
              </div>
              <span>www.survey-system.com</span>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          © 2025 Survey System. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <SystemConfigSection />
      <QuestionTypesSection />
      <GiftRegistrationSection />
      <WebInterfaceSection />
      <MobileAppSection />
      <SystemArchitectureSection />
      <FooterSection />
    </div>
  );
}

export default App;
