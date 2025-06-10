import React, { useState } from 'react';
import { BookOpen, ArrowLeft, Star, Heart, Bookmark, Share2, Flag, ChevronLeft, ChevronRight, CheckCircle, AlertTriangle, User, ThumbsUp, MessageCircle, Download } from 'lucide-react';

const Screen9State3ActivityDetailPage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [userRating, setUserRating] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);

  const activity = {
    id: 1,
    title: 'Kitchen Science Lab',
    description: 'Transform your kitchen into a science laboratory with simple experiments using common ingredients. Perfect for curious minds who love to explore and discover!',
    creator: 'ScienceMom',
    creatorId: 'SM_2847',
    createdAt: '2024-01-10',
    rating: 4.8,
    reviewCount: 67,
    saves: 234,
    views: 1247,
    difficulty: 'Medium',
    ageRange: '5-8 years',
    duration: '30-45 minutes',
    tags: ['science', 'kitchen', 'experiments', 'chemistry', 'stem'],
    images: [
      { url: '🧪', alt: 'Main experiment setup' },
      { url: '🌋', alt: 'Volcano reaction' },
      { url: '🧊', alt: 'Ice experiments' },
      { url: '🎨', alt: 'Color mixing' }
    ],
    materials: [
      { item: 'Baking soda', required: true, substitution: null },
      { item: 'White vinegar', required: true, substitution: 'Lemon juice can work but less effective' },
      { item: 'Food coloring', required: false, substitution: 'Natural alternatives: beet juice, turmeric' },
      { item: 'Measuring cups', required: true, substitution: 'Any cup with markings' },
      { item: 'Funnel', required: false, substitution: 'Roll paper into cone shape' },
      { item: 'Clear containers', required: true, substitution: 'Mason jars, glasses, or plastic bottles' }
    ],
    instructions: [
      {
        step: 1,
        title: 'Prepare Your Workspace',
        description: 'Clear a flat surface and lay down newspaper or towels to protect from spills. Gather all materials within easy reach.',
        image: '🧹',
        tips: 'Have wet wipes ready for quick cleanup between experiments.'
      },
      {
        step: 2,
        title: 'Create the Volcano Base',
        description: 'Place a small cup or bottle in the center of a tray. Build a volcano shape around it using clay, playdough, or even sand.',
        image: '🏔️',
        tips: 'Leave the top opening clear for the eruption!'
      },
      {
        step: 3,
        title: 'Mix the Magic Potion',
        description: 'Add 2 tablespoons of baking soda to your volcano. In a separate container, mix 1/4 cup vinegar with food coloring.',
        image: '🥄',
        tips: 'Red and orange make great lava colors!'
      },
      {
        step: 4,
        title: 'The Big Eruption',
        description: 'Quickly pour the colored vinegar into the baking soda and watch the chemical reaction create a bubbling eruption!',
        image: '💥',
        tips: 'Pour steadily for the best effect. Try different color combinations!'
      },
      {
        step: 5,
        title: 'Explore Variations',
        description: 'Try different ratios, add dish soap for more bubbles, or experiment with warm vs. cold liquids.',
        image: '🔬',
        tips: 'Ask your child to predict what will happen with each change.'
      }
    ],
    learningOutcomes: [
      'Understanding chemical reactions',
      'Observation and prediction skills',
      'Following step-by-step instructions',
      'Measuring and counting practice'
    ]
  };

  const reviews = [
    {
      id: 1,
      author: 'MomOfThree',
      authorId: 'MOT_4521',
      rating: 5,
      date: '2024-01-15',
      comment: 'My kids absolutely loved this! We spent an entire afternoon doing different variations. The instructions were so clear and easy to follow.',
      helpful: 23,
      images: ['📸', '📸']
    },
    {
      id: 2,
      author: 'TeacherJen',
      authorId: 'TJ_7892',
      rating: 4,
      date: '2024-01-12',
      comment: 'Great activity for the classroom. I used it with my 2nd graders and they were amazed by the reactions. Perfect for introducing basic chemistry concepts.',
      helpful: 18,
      images: []
    },
    {
      id: 3,
      author: 'DadExperimenter',
      authorId: 'DE_3456',
      rating: 5,
      date: '2024-01-08',
      comment: 'Simple but effective! My 6-year-old is now asking to do science experiments every day. Will definitely try more activities from this creator.',
      helpful: 15,
      images: ['📸']
    }
  ];

  const similarActivities = [
    {
      id: 2,
      title: 'Rainbow Density Tower',
      creator: 'ScienceMom',
      rating: 4.7,
      image: '🌈',
      saves: 189
    },
    {
      id: 3,
      title: 'Magic Milk Experiment',
      creator: 'LabMama',
      rating: 4.9,
      image: '🥛',
      saves: 156
    },
    {
      id: 4,
      title: 'Dancing Raisins',
      creator: 'KitchenScience',
      rating: 4.6,
      image: '🍇',
      saves: 142
    },
    {
      id: 5,
      title: 'Invisible Ink Messages',
      creator: 'SecretAgent',
      rating: 4.8,
      image: '🕵️',
      saves: 201
    }
  ];

  const reportReasons = [
    'Inappropriate content',
    'Safety concerns',
    'Misleading information',
    'Copyright violation',
    'Spam or advertising'
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % activity.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + activity.images.length) % activity.images.length);
  };

  const handleRating = (rating) => {
    setUserRating(rating);
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        24
      </div>
      
      {/* Header */}
      <header className="bg-[#FAFAFA] shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="text-[#2E7D32]" size={32} />
              <h1 className="text-2xl font-bold text-[#2C2C2C]">Montessori Activities</h1>
            </div>
            <nav className="flex items-center gap-8">
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Generate Activities
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                My Collection
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Generators
              </button>
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Community
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Back Navigation */}
      <div className="bg-[#FFFFFF] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <button className="flex items-center gap-2 text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium">
            <ArrowLeft size={16} />
            Back to Search Results
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Activity Header */}
            <div className="bg-[#FFFFFF] rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-3 tracking-[-0.3px]">
                    {activity.title}
                  </h1>
                  <p className="text-[18px] leading-[26px] text-[#5C5C5C] mb-4">
                    {activity.description}
                  </p>
                  
                  <div className="flex items-center gap-6 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={18}
                            className={`${
                              star <= activity.rating
                                ? 'text-[#FFA726] fill-current'
                                : 'text-[#E8E8E8]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[16px] font-medium text-[#2C2C2C]">{activity.rating}</span>
                      <span className="text-[14px] text-[#8C8C8C]">({activity.reviewCount} reviews)</span>
                    </div>
                    <span className="text-[14px] text-[#8C8C8C]">{activity.saves} saves</span>
                    <span className="text-[14px] text-[#8C8C8C]">{activity.views} views</span>
                  </div>

                  <div className="flex items-center gap-4 text-[14px] text-[#5C5C5C]">
                    <span className="px-3 py-1 bg-[#E8F5E8] text-[#2E7D32] rounded-full font-medium">
                      {activity.difficulty}
                    </span>
                    <span>{activity.ageRange}</span>
                    <span>{activity.duration}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                      isLiked 
                        ? 'bg-[#FFE8E8] text-[#D84315]' 
                        : 'bg-[#F8F9F8] text-[#8C8C8C] hover:text-[#D84315]'
                    }`}
                  >
                    <Heart size={20} className={isLiked ? 'fill-current' : ''} />
                  </button>
                  <button
                    onClick={() => setIsSaved(!isSaved)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                      isSaved 
                        ? 'bg-[#E8F5E8] text-[#2E7D32]' 
                        : 'bg-[#F8F9F8] text-[#8C8C8C] hover:text-[#2E7D32]'
                    }`}
                  >
                    <Bookmark size={20} className={isSaved ? 'fill-current' : ''} />
                  </button>
                  <button className="w-12 h-12 bg-[#F8F9F8] rounded-xl flex items-center justify-center hover:bg-[#E8F5E8] hover:text-[#2E7D32] transition-colors">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#E8E8E8]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#E8F5E8] rounded-full flex items-center justify-center">
                    <User className="text-[#2E7D32]" size={20} />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#2C2C2C]">Created by {activity.creator}</p>
                    <p className="text-[12px] text-[#8C8C8C]">ID: {activity.creatorId} • {activity.createdAt}</p>
                  </div>
                </div>
                
                <button
                  onClick={() => setShowReportModal(true)}
                  className="flex items-center gap-2 px-3 py-1.5 text-[12px] text-[#8C8C8C] hover:text-[#D32F2F] transition-colors"
                >
                  <Flag size={12} />
                  Report
                </button>
              </div>
            </div>

            {/* Image Gallery */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-4 tracking-[-0.1px]">
                Images
              </h2>
              
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-[#E8F5E8] to-[#F5F6F4] rounded-xl flex items-center justify-center text-6xl mb-4">
                  {activity.images[currentImageIndex].url}
                </div>
                
                {activity.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white bg-opacity-80 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-200"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white bg-opacity-80 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-200"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Navigation */}
              <div className="flex gap-3 mt-4">
                {activity.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-16 h-16 rounded-lg flex items-center justify-center text-xl transition-all duration-200 ${
                      index === currentImageIndex
                        ? 'bg-[#E8F5E8] border-2 border-[#2E7D32]'
                        : 'bg-[#F8F9F8] border border-[#E8E8E8] hover:border-[#2E7D32]'
                    }`}
                  >
                    {image.url}
                  </button>
                ))}
              </div>
            </div>

            {/* Materials List */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-4 tracking-[-0.1px]">
                Materials Needed
              </h2>
              
              <div className="space-y-3">
                {activity.materials.map((material, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F8F9F8] transition-colors">
                    <CheckCircle className={`text-[#388E3C] mt-0.5 flex-shrink-0 ${material.required ? '' : 'opacity-50'}`} size={18} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[14px] font-medium ${material.required ? 'text-[#2C2C2C]' : 'text-[#8C8C8C]'}`}>
                          {material.item}
                        </span>
                        {!material.required && (
                          <span className="text-[10px] px-2 py-0.5 bg-[#E8E8E8] text-[#8C8C8C] rounded-full">
                            Optional
                          </span>
                        )}
                      </div>
                      {material.substitution && (
                        <p className="text-[12px] text-[#66BB6A] mt-1">
                          💡 Substitution: {material.substitution}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-4 tracking-[-0.1px]">
                Step-by-Step Instructions
              </h2>
              
              <div className="space-y-6">
                {activity.instructions.map((instruction, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-8 h-8 bg-[#2E7D32] text-white rounded-full flex items-center justify-center text-[14px] font-medium flex-shrink-0">
                      {instruction.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-[16px] font-medium text-[#2C2C2C]">{instruction.title}</h3>
                        <span className="text-2xl">{instruction.image}</span>
                      </div>
                      <p className="text-[14px] text-[#5C5C5C] mb-2 leading-relaxed">
                        {instruction.description}
                      </p>
                      {instruction.tips && (
                        <div className="flex items-start gap-2 p-3 bg-[#FFF8E1] rounded-lg">
                          <AlertTriangle className="text-[#FF8F00] mt-0.5 flex-shrink-0" size={14} />
                          <p className="text-[12px] text-[#FF8F00] font-medium">
                            Tip: {instruction.tips}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Outcomes */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-4 tracking-[-0.1px]">
                Learning Outcomes
              </h2>
              
              <div className="grid md:grid-cols-2 gap-3">
                {activity.learningOutcomes.map((outcome, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-[#E8F5E8] rounded-lg">
                    <CheckCircle className="text-[#388E3C]" size={16} />
                    <span className="text-[14px] text-[#2C2C2C]">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] tracking-[-0.1px]">
                  Community Reviews
                </h2>
                <button className="bg-[#2E7D32] text-[#FAFAFA] h-10 px-4 rounded-lg font-medium text-[14px] hover:bg-[#1B5E20] transition-colors">
                  Write Review
                </button>
              </div>

              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="pb-6 border-b border-[#F0F0F0] last:border-b-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#E8F5E8] rounded-full flex items-center justify-center">
                          <User className="text-[#2E7D32]" size={16} />
                        </div>
                        <div>
                          <p className="text-[14px] font-medium text-[#2C2C2C]">{review.author}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  size={12}
                                  className={`${
                                    star <= review.rating
                                      ? 'text-[#FFA726] fill-current'
                                      : 'text-[#E8E8E8]'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-[12px] text-[#8C8C8C]">{review.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-[14px] text-[#5C5C5C] mb-3 leading-relaxed">
                      {review.comment}
                    </p>

                    {review.images.length > 0 && (
                      <div className="flex gap-2 mb-3">
                        {review.images.map((image, index) => (
                          <div key={index} className="w-12 h-12 bg-[#F8F9F8] rounded-lg flex items-center justify-center text-lg">
                            {image}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1 text-[12px] text-[#8C8C8C] hover:text-[#2E7D32] transition-colors">
                        <ThumbsUp size={12} />
                        Helpful ({review.helpful})
                      </button>
                      <button className="flex items-center gap-1 text-[12px] text-[#8C8C8C] hover:text-[#2E7D32] transition-colors">
                        <MessageCircle size={12} />
                        Reply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-[#2E7D32] text-[#FAFAFA] h-12 rounded-xl font-medium text-base shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center justify-center gap-2">
                  <Download size={16} />
                  Save to Collection
                </button>
                <button className="w-full border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-12 rounded-xl font-medium text-base hover:bg-[#E8F5E8] transition-all duration-300 flex items-center justify-center gap-2">
                  <Share2 size={16} />
                  Share Activity
                </button>
              </div>
            </div>

            {/* Rate This Activity */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">Rate This Activity</h3>
              <div className="flex items-center justify-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRating(star)}
                    className={`transition-colors ${
                      star <= userRating
                        ? 'text-[#FFA726]'
                        : 'text-[#E8E8E8] hover:text-[#FFA726]'
                    }`}
                  >
                    <Star size={24} className={star <= userRating ? 'fill-current' : ''} />
                  </button>
                ))}
              </div>
              {userRating > 0 && (
                <p className="text-center text-[14px] text-[#5C5C5C]">
                  You rated this {userRating} star{userRating !== 1 ? 's' : ''}
                </p>
              )}
            </div>

            {/* Tags */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {activity.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-[#E8F5E8] text-[#2E7D32] rounded-full text-[12px] font-medium cursor-pointer hover:bg-[#A5D6A7] transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Similar Activities */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">Similar Activities</h3>
              <div className="space-y-3">
                {similarActivities.map((similar) => (
                  <div key={similar.id} className="group cursor-pointer">
                    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F8F9F8] transition-colors duration-200">
                      <div className="w-12 h-12 bg-[#E8F5E8] rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                        {similar.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[14px] font-medium text-[#2C2C2C] truncate group-hover:text-[#2E7D32] transition-colors">
                          {similar.title}
                        </h4>
                        <p className="text-[12px] text-[#8C8C8C] mb-1">by {similar.creator}</p>
                        <div className="flex items-center justify-between text-[12px] text-[#8C8C8C]">
                          <div className="flex items-center gap-1">
                            <Star size={10} className="text-[#FFA726] fill-current" />
                            {similar.rating}
                          </div>
                          <span>{similar.saves} saves</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 max-w-md w-full mx-4 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-medium text-[#2C2C2C]">Report Activity</h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8E8E8] transition-colors"
              >
                ×
              </button>
            </div>
            
            <p className="text-[14px] text-[#5C5C5C] mb-4">
              Please select a reason for reporting this activity:
            </p>
            
            <div className="space-y-2 mb-6">
              {reportReasons.map((reason, index) => (
                <label key={index} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-[#F8F9F8] transition-colors">
                  <input
                    type="radio"
                    name="reportReason"
                    className="w-4 h-4 text-[#D32F2F] border-[#CCCCCC] focus:ring-[#D32F2F]"
                  />
                  <span className="text-[14px] text-[#2C2C2C]">{reason}</span>
                </label>
              ))}
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 border-2 border-[#E8E8E8] text-[#5C5C5C] bg-transparent h-12 rounded-xl font-medium text-base hover:bg-[#F8F9F8] transition-all duration-300"
              >
                Cancel
              </button>
              <button className="flex-1 bg-[#D32F2F] text-white h-12 rounded-xl font-medium text-base hover:bg-[#B71C1C] transition-all duration-300">
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Screen9State3ActivityDetailPage; 