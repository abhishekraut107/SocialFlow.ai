export const kpis = [
  { title: "Total Likes", value: "2.4M", change: "+14.2%", trend: "up", color: "#4285f4" },
  { title: "Total Comments", value: "148K", change: "+5.4%", trend: "up", color: "#9b72cb" },
  { title: "Total Shares", value: "84K", change: "-2.1%", trend: "down", color: "#d96570" },
  { title: "Engagement Rate", value: "6.8%", change: "+1.2%", trend: "up", color: "#4285f4" },
  { title: "Total Reach", value: "12.8M", change: "+22.4%", trend: "up", color: "#10a37f" },
  { title: "Total Impressions", value: "24.5M", change: "+18.9%", trend: "up", color: "#9b72cb" },
  { title: "Followers Growth", value: "+45K", change: "+8.1%", trend: "up", color: "#d96570" },
  { title: "Top Platform", value: "Instagram", change: "+12.4%", trend: "up", color: "#dd2a7b" },
  { title: "Best Posting Time", value: "6:00 PM", change: "Consistent", trend: "up", color: "#4285f4" },
  { title: "Avg Engagement", value: "12.4K", change: "+4.3%", trend: "up", color: "#10a37f" },
  { title: "Monthly Growth", value: "18.2%", change: "+2.1%", trend: "up", color: "#9b72cb" },
  { title: "AI Score", value: "94/100", change: "+2 Points", trend: "up", color: "#FF6B6B" },
];

export const engagementTrendData = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  instagram: Math.floor(Math.random() * 5000) + 10000,
  twitter: Math.floor(Math.random() * 3000) + 5000,
  linkedin: Math.floor(Math.random() * 2000) + 3000,
}));

export const platformPerformanceData = [
  { name: 'Instagram', likes: 120, comments: 45, shares: 32 },
  { name: 'Twitter', likes: 85, comments: 30, shares: 50 },
  { name: 'LinkedIn', likes: 45, comments: 20, shares: 15 },
  { name: 'Facebook', likes: 60, comments: 25, shares: 20 },
];

export const contentTypeData = [
  { name: 'Reels', value: 45, fill: '#dd2a7b' },
  { name: 'Images', value: 25, fill: '#4285f4' },
  { name: 'Videos', value: 20, fill: '#9b72cb' },
  { name: 'Carousels', value: 10, fill: '#10a37f' },
];

export const followersGrowthData = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
  followers: Math.floor(10000 + (i * 2000) + (Math.random() * 1000)),
}));

export const reachVsImpressionsData = Array.from({ length: 14 }, (_, i) => ({
  day: `Day ${i + 1}`,
  reach: Math.floor(Math.random() * 8000) + 20000,
  impressions: Math.floor(Math.random() * 15000) + 30000,
}));

export const aiPredictionData = Array.from({ length: 10 }, (_, i) => ({
  time: `T+${i}`,
  predicted: Math.floor(Math.random() * 3000) + 15000 + (i * 500),
  actual: i < 5 ? Math.floor(Math.random() * 3000) + 15000 + (i * 500) : null,
}));

export const topPostsData = [
  { title: 'Product Launch Video', engagement: 45000 },
  { title: 'Behind the Scenes Story', engagement: 38000 },
  { title: 'Customer Success Carousel', engagement: 32000 },
  { title: 'Industry Insights Infographic', engagement: 28000 },
  { title: 'Team Building Post', engagement: 22000 },
];

export const engagementFunnelData = [
  { name: 'Impressions', value: 100000, fill: '#4285f4' },
  { name: 'Reach', value: 75000, fill: '#9b72cb' },
  { name: 'Likes', value: 12000, fill: '#d96570' },
  { name: 'Shares', value: 3500, fill: '#10a37f' },
  { name: 'Comments', value: 1200, fill: '#f4b400' },
];
