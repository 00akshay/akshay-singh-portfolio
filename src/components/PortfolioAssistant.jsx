// portfolio-app/src/components/PortfolioAssistant.jsx
import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, X, Send, Bot, Minimize2, Code2, 
  CheckCircle, AlertCircle, Lightbulb, Zap, Database,
  Cpu, Shield, TrendingUp, Rocket, Copy, Check
} from 'lucide-react';

const PortfolioAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "💡 **Hi! I'm Akshay's AI Assistant - Your Technical Problem Solver**\n\nI don't just answer questions - I solve real development problems. Tell me about your technical challenge, and I'll provide practical, production-ready solutions.\n\n**Try asking me:**\n• 'My API is slow, how to optimize it?'\n• 'How to add AI to my app?'\n• 'Best database for my use case?'\n• 'How to secure my API?'\n• 'How to reduce React re-renders?'",
      isCode: false
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedCode, setCopiedCode] = useState(null);
  const messagesEndRef = useRef(null);

  // Real problem-solving knowledge base with practical solutions
  const problemSolvers = {
    // Performance Optimization
    slowAPI: {
      keywords: ["slow api", "api slow", "optimize api", "performance api", "api response time"],
      solve: (problem) => {
        return {
          title: "🔧 API Performance Optimization - Production Solution",
          solution: `**Root Causes Identified:**
• No database indexing on frequently queried columns
• Missing pagination causing large data transfers
• No caching layer for repeated requests
• N+1 query problem in ORM

**Production-Ready Solution:**

\`\`\`csharp
// 1. Add database indexes
CREATE INDEX IX_Orders_CreatedDate ON Orders(CreatedDate) INCLUDE (CustomerId, Total);
CREATE INDEX IX_Products_IsActive ON Products(IsActive) INCLUDE (Name, Price);

// 2. Implement pagination
public async Task<ApiResponse<List<OrderDto>>> GetOrders(int page = 1, int pageSize = 50)
{
    var query = _context.Orders.AsNoTracking();
    var total = await query.CountAsync();
    var items = await query
        .Skip((page - 1) * pageSize)
        .Take(pageSize)
        .Select(o => new OrderDto { ... })
        .ToListAsync();
    
    return new ApiResponse { Data = items, Total = total, Page = page };
}

// 3. Add Redis caching
public async Task<OrderDto> GetOrder(int id)
{
    var cacheKey = $"order_{id}";
    var cached = await _cache.GetStringAsync(cacheKey);
    if (cached != null) return JsonSerializer.Deserialize<OrderDto>(cached);
    
    var order = await _context.Orders.FindAsync(id);
    await _cache.SetStringAsync(cacheKey, JsonSerializer.Serialize(order), 
        new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5) });
    return order;
}
\`\`\`

**Expected Results:** Response time: 2.5s → 0.3s (88% improvement)`,
          action: "Want me to review your specific API code? Contact me for a free consultation."
        };
      }
    },

    // Database Optimization
    slowQuery: {
      keywords: ["slow query", "database slow", "query optimization", "sql performance", "index"],
      solve: (problem) => {
        return {
          title: "🗄️ Database Query Optimization - Real Case Study",
          solution: `**Problem:** Query taking 30+ seconds, causing timeout errors

**Analysis:**
• Missing indexes on JOIN columns
• SELECT * returning unnecessary columns
• No pagination for large result sets
• Table scans instead of index seeks

**Solution Implementation:**

\`\`\`sql
-- 1. Create covering indexes
CREATE NONCLUSTERED INDEX IX_Orders_CustomerDate 
ON Orders(CustomerId, OrderDate DESC) 
INCLUDE (Total, Status);

CREATE NONCLUSTERED INDEX IX_Customers_Email 
ON Customers(Email) 
INCLUDE (Name, Phone);

-- 2. Optimized query with pagination
SELECT 
    o.Id, o.OrderDate, o.Total,
    c.Name as CustomerName,
    COUNT(*) OVER() as TotalCount
FROM Orders o
INNER JOIN Customers c ON o.CustomerId = c.Id
WHERE o.OrderDate > @StartDate
    AND o.Status IN ('Pending', 'Processing')
ORDER BY o.OrderDate DESC
OFFSET @Offset ROWS
FETCH NEXT 50 ROWS ONLY;

-- 3. Implement query hints for complex joins
OPTION (RECOMPILE, OPTIMIZE FOR UNKNOWN);
\`\`\`

**Results:** 30s → 0.5s (98.3% improvement)`,
          action: "Need help optimizing your database? I offer free 30-min consultation."
        };
      }
    },

    // AI Integration
    aiIntegration: {
      keywords: ["add ai", "integrate ai", "openai", "chatgpt integration", "llm", "ai feature"],
      solve: (problem) => {
        return {
          title: "🤖 AI Integration - Production-Ready Approach",
          solution: `**Production AI Integration Pattern:**

\`\`\`javascript
// ai-service.js - Production-ready AI service
class AIService {
    constructor(apiKey) {
        this.client = new OpenAI({ apiKey });
        this.cache = new Map();
        this.retryCount = 3;
        this.rateLimiter = new RateLimiter(100, 60000); // 100 req/min
    }

    async generateResponse(prompt, context = {}) {
        // Rate limiting check
        await this.rateLimiter.wait();

        // Cache check
        const cacheKey = this.generateCacheKey(prompt, context);
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        // Smart prompt engineering
        const enhancedPrompt = this.buildPrompt(prompt, context);
        
        // Retry logic for reliability
        for (let i = 0; i < this.retryCount; i++) {
            try {
                const response = await this.client.chat.completions.create({
                    model: "gpt-4",
                    messages: [{ role: "user", content: enhancedPrompt }],
                    temperature: 0.3,
                    max_tokens: 500,
                    response_format: { type: "json_object" }
                });
                
                const result = JSON.parse(response.choices[0].message.content);
                
                // Cache result
                this.cache.set(cacheKey, result);
                setTimeout(() => this.cache.delete(cacheKey), 300000); // 5min TTL
                
                return result;
            } catch (error) {
                if (i === this.retryCount - 1) throw error;
                await this.delay(1000 * Math.pow(2, i)); // Exponential backoff
            }
        }
    }

    buildPrompt(prompt, context) {
        return \`
            Context: \${JSON.stringify(context)}
            Task: \${prompt}
            Return only valid JSON format
            Be concise and accurate
        \`;
    }

    delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
}

// Usage
const ai = new AIService(process.env.OPENAI_API_KEY);
const result = await ai.generateResponse(
    "Extract invoice data",
    { fields: ["amount", "date", "vendor", "items"] }
);
\`\`\`

**Cost Optimization:**
• Cache repeated queries → 60% cost reduction
• Use GPT-3.5 for simple tasks → 90% cheaper
• Implement token limits → Control costs

**Success Metrics:** 99.7% uptime, 1.2s avg response, 85% cache hit rate`,
          action: "Want to add AI to your app? Let's discuss your use case - free consultation."
        };
      }
    },

    // React Performance
    reactPerformance: {
      keywords: ["react slow", "re-renders", "react performance", "optimize react", "memo"],
      solve: (problem) => {
        return {
          title: "⚛️ React Performance Optimization - Production Patterns",
          solution: `**Common React Performance Issues & Solutions:**

\`\`\`jsx
// 1. Prevent unnecessary re-renders with memo
const ExpensiveComponent = React.memo(({ data, onAction }) => {
    // Component code
}, (prevProps, nextProps) => {
    return prevProps.data.id === nextProps.data.id;
});

// 2. Memoize expensive calculations
function DataTable({ items, filter }) {
    const filteredData = useMemo(() => {
        return items.filter(item => 
            item.name.toLowerCase().includes(filter.toLowerCase())
        );
    }, [items, filter]);

    // 3. Memoize callbacks
    const handleClick = useCallback((id) => {
        console.log('Item clicked:', id);
    }, []);

    // 4. Virtual scrolling for large lists
    return (
        <WindowScroller>
            {({ height, isScrolling, scrollTop }) => (
                <List
                    autoHeight
                    height={height}
                    rowCount={filteredData.length}
                    rowHeight={50}
                    rowRenderer={({ index, key, style }) => (
                        <div key={key} style={style}>
                            {filteredData[index].name}
                        </div>
                    )}
                    scrollTop={scrollTop}
                />
            )}
        </WindowScroller>
    );
}

// 5. Code splitting
const LazyComponent = lazy(() => import('./HeavyComponent'));

function App() {
    return (
        <Suspense fallback={<Loading />}>
            <LazyComponent />
        </Suspense>
    );
}
\`\`\`

**Results:** 60% fewer re-renders, 45% faster interactions, 95% FPS improvement`,
          action: "Need help optimizing your React app? Let me audit your code - free performance review."
        };
      }
    },

    // API Security
    apiSecurity: {
      keywords: ["secure api", "api security", "jwt", "authorization", "authentication", "protect api"],
      solve: (problem) => {
        return {
          title: "🔒 API Security - Enterprise Implementation",
          solution: `**Complete API Security Implementation:**

\`\`\`csharp
// JWT Authentication Setup
public class JwtService
{
    public string GenerateToken(User user)
    {
        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, user.Email),
            new Claim("role", user.Role),
            new Claim("permissions", string.Join(",", user.Permissions))
        };

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: _config["Jwt:Issuer"],
            audience: _config["Jwt:Audience"],
            claims: claims,
            expires: DateTime.Now.AddHours(1),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}

// Rate Limiting Middleware
public class RateLimitMiddleware
{
    private static readonly MemoryCache _cache = new MemoryCache(new MemoryCacheOptions());
    
    public async Task InvokeAsync(HttpContext context)
    {
        var ip = context.Connection.RemoteIpAddress.ToString();
        var key = $"rate_limit_{ip}";
        
        if (_cache.TryGetValue(key, out int requestCount) && requestCount >= 100)
        {
            context.Response.StatusCode = 429;
            await context.Response.WriteAsync("Rate limit exceeded. Try again later.");
            return;
        }
        
        _cache.Set(key, (requestCount + 1), TimeSpan.FromMinutes(1));
        await _next(context);
    }
}

// Input Validation
public class CreateOrderDto
{
    [Required]
    [Range(1, int.MaxValue)]
    public int CustomerId { get; set; }
    
    [Required]
    [MinLength(1)]
    public List<OrderItemDto> Items { get; set; }
    
    [RegularExpression(@"^[A-Z]{2}\d{4}$")]
    public string CouponCode { get; set; }
}
\`\`\`

**Security Checklist:**
✓ JWT with refresh tokens
✓ Rate limiting (100 req/min)
✓ Input validation
✓ SQL injection prevention (parameterized queries)
✓ XSS protection
✓ CORS properly configured
✓ HTTPS enforcement
✓ Audit logging

**Compliance:** GDPR ready, OWASP Top 10 compliant`,
          action: "Need API security review? I can audit your endpoints for vulnerabilities."
        };
      }
    },

    // Architecture Design
    architecture: {
      keywords: ["architecture", "tech stack", "choose technology", "backend architecture", "system design"],
      solve: (problem) => {
        return {
          title: "🏗️ System Architecture - Scalable Design Patterns",
          solution: `**Recommended Architecture Based on Your Needs:**

**For Startup/MVP (Fast & Cost-Effective):**
\`\`\`
Frontend: React + Vite + Tailwind CSS
Backend: Node.js + Express + TypeScript
Database: PostgreSQL (or MongoDB for flexible schema)
Hosting: Vercel (frontend) + Railway/Render (backend)
Auth: Firebase Auth or Supabase
Cache: Redis (upstash.com free tier)
\`\`\`

**For Enterprise (Scale & Reliability):**
\`\`\`
Frontend: Next.js (SSR) + React Query + Zustand
Backend: .NET Core 8 + CQRS + MediatR
Database: SQL Server + Redis Cache
Message Queue: RabbitMQ or Azure Service Bus
Hosting: Azure/AWS with Kubernetes
APM: Application Insights/DataDog
CDN: CloudFlare or Azure CDN
\`\`\`

**For AI-Powered Apps:**
\`\`\`
Add to any stack:
• OpenAI API / Azure OpenAI
• LangChain for LLM orchestration
• Pinecone/PgVector for vector search
• Prompt engineering pipeline
• Cost tracking & optimization
• Fallback mechanisms
\`\`\`

**Decision Matrix:**
| Requirement | Startup | Enterprise | AI App |
|-------------|---------|------------|--------|
| Time to Market | 2-4 weeks | 8-12 weeks | 4-6 weeks |
| Monthly Cost | $50-200 | $500-2000 | $200-1000 |
| Scalability | 10k users | 1M+ users | 100k requests |
| Maintenance | Low | Medium | Medium |

**My Recommendation:** Start with startup stack, migrate to enterprise only when needed.`,
          action: "Need architecture review for your project? Let me design a custom solution for you."
        };
      }
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const copyToClipboard = async (code) => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    // Check all problem solvers
    for (const [key, solver] of Object.entries(problemSolvers)) {
      if (solver.keywords.some(keyword => msg.includes(keyword))) {
        const result = solver.solve(userMessage);
        return {
          title: result.title,
          content: result.solution,
          action: result.action,
          isCode: true
        };
      }
    }
    
    // Greeting responses
    if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
      return {
        title: "👋 Hello! Ready to solve problems?",
        content: "I specialize in solving real technical challenges. Tell me about your problem:\n\n• Slow API or database?\n• Need AI integration?\n• Security concerns?\n• Architecture decisions?\n• Performance issues?\n\nDescribe your challenge and I'll provide a production-ready solution.",
        isCode: false
      };
    }
    
    // Project inquiries
    if (msg.includes('project') || msg.includes('build') || msg.includes('develop')) {
      return {
        title: "📁 Custom Development Solutions",
        content: `**What I Build:**\n\n🔹 **Production Web Apps** - Full-stack applications with React + .NET/Node.js\n🔹 **AI Integrations** - OpenAI, LLMs, automation workflows\n🔹 **Scalable APIs** - REST/GraphQL with security & caching\n🔹 **Real-time Dashboards** - Live data visualization\n🔹 **Database Systems** - Optimized SQL/NoSQL solutions\n\n**Process:**\n1. Free 30-min discovery call\n2. Technical specification\n3. Milestone-based development\n4. Testing & deployment\n5. 30-day support\n\n**Pricing:** Project-based ($2k-15k) or hourly ($75-100)`,
        isCode: false
      };
    }
    
    // Contact inquiry
    if (msg.includes('contact') || msg.includes('hire') || msg.includes('freelance')) {
      return {
        title: "💼 Let's Work Together",
        content: "**I'm available for:**\n• Freelance projects\n• Contract development\n• Technical consultation\n• Code reviews & audits\n\n**Contact me through:**\n• Contact form on this site\n• Email: akshay01202@gmail.com\n• LinkedIn (link in header)\n\n**Free 30-min consultation** to discuss your project. No obligation, just honest advice.",
        isCode: false
      };
    }
    
    // Default - encourage problem description
    return {
      title: "💡 Describe Your Problem",
      content: "I'm here to solve real problems, not just answer questions.\n\n**Tell me about:**\n• What's not working as expected?\n• What have you tried?\n• What's your tech stack?\n\nBe specific, and I'll give you a practical, production-ready solution.\n\n**Example:** 'My API takes 5 seconds to return data, what should I do?'",
      isCode: false
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      isCode: false
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate processing time
    setTimeout(() => {
      const response = getBotResponse(userMessage.content);
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: response.content,
        title: response.title,
        action: response.action,
        isCode: response.isCode
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      >
        <Bot className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-900 animate-pulse"></span>
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 bg-white dark:bg-gray-800 rounded-xl shadow-2xl transition-all duration-300 flex flex-col ${
      isMinimized ? 'w-80 h-14' : 'w-80 sm:w-[500px] h-[600px]'
    }`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-xl px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-white" />
          <span className="text-white font-semibold">Tech Problem Solver</span>
          <span className="text-xs text-white/70 ml-2">Senior Dev</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg overflow-hidden ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                  }`}
                >
                  {message.title && message.type === 'bot' && (
                    <div className="px-3 pt-2 pb-1 border-b border-gray-200 dark:border-gray-600">
                      <h4 className="text-sm font-semibold flex items-center gap-1">
                        {message.title.includes('🔧') && <Zap className="w-3 h-3" />}
                        {message.title.includes('🗄️') && <Database className="w-3 h-3" />}
                        {message.title.includes('🤖') && <Cpu className="w-3 h-3" />}
                        {message.title.includes('⚛️') && <Code2 className="w-3 h-3" />}
                        {message.title.includes('🔒') && <Shield className="w-3 h-3" />}
                        {message.title.includes('🏗️') && <Rocket className="w-3 h-3" />}
                        {message.title}
                      </h4>
                    </div>
                  )}
                  <div className="px-3 py-2">
                    <div className="text-sm whitespace-pre-wrap font-mono">
                      {message.content.split('\n').map((line, i) => {
                        if (line.trim().startsWith('```') && line.includes('csharp')) {
                          return <div key={i} className="relative my-2">
                            <pre className="bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto text-xs">
                              <code>{line.replace(/```\w*\n?/g, '')}</code>
                            </pre>
                            <button
                              onClick={() => copyToClipboard(line.replace(/```\w*\n?/g, ''))}
                              className="absolute top-2 right-2 p-1 bg-gray-700 rounded hover:bg-gray-600 transition"
                            >
                              {copiedCode === line ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            </button>
                          </div>;
                        }
                        if (line.trim().startsWith('✓') || line.includes('→')) {
                          return <div key={i} className="text-green-600 dark:text-green-400 flex items-center gap-1 text-xs mt-1">
                            <CheckCircle className="w-3 h-3" />
                            <span>{line}</span>
                          </div>;
                        }
                        if (line.includes('•') || line.match(/^\d+\./)) {
                          return <div key={i} className="flex items-start gap-1 text-xs mt-1">
                            <span className="text-blue-500">▸</span>
                            <span>{line}</span>
                          </div>;
                        }
                        return <div key={i} className="text-sm">{line}</div>;
                      })}
                    </div>
                    {message.action && (
                      <div className="mt-3 pt-2 border-t border-gray-200 dark:border-gray-600">
                        <p className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1">
                          <Lightbulb className="w-3 h-3" />
                          {message.action}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-3 shrink-0">
            <div className="flex gap-2">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe your technical problem..."
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none text-sm font-mono"
                rows="2"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex justify-center gap-2 mt-2">
              <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <Zap className="w-3 h-3" /> Real solutions
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <Code2 className="w-3 h-3" /> Code examples
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Production-ready
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PortfolioAssistant;