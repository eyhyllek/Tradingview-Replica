import React, { useState, useRef, useEffect } from 'react';
import { Ticker } from '../types';
import { LineChart, BarChart2, Sliders, Eraser } from 'lucide-react';

interface ChartTabProps {
  tickers: Ticker[];
}

interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// Generate high fidelity mock candlestick series data
const generateMockChartData = (symbol: string, tf: string, basePrice: number): Candle[] => {
  const points = 24;
  const list: Candle[] = [];
  let currentPrice = basePrice * 0.92; // start slightly lower

  // Dynamic seed based on symbol name to make charts distinctive
  const seed = symbol.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const volatility = symbol.includes('BTC') ? 0.03 : symbol.includes('RKLB') ? 0.04 : 0.012;

  for (let i = 0; i < points; i++) {
    // Trigonometric wave + random walk to simulate realistic market price trends
    const wave = Math.sin((i / 4) + seed) * (basePrice * volatility * 1.5);
    const noise = (Math.sin(i * 1.7 + seed) * Math.cos(i * 0.9)) * (basePrice * volatility * 0.6);
    
    const open = currentPrice;
    const close = basePrice * 0.95 + wave + noise;
    const high = Math.max(open, close) + (Math.random() * (basePrice * volatility * 0.5));
    const low = Math.min(open, close) - (Math.random() * (basePrice * volatility * 0.5));
    const volume = Math.round(1000 + Math.random() * 9000);

    const time = `${i + 1}${tf.includes('m') ? 'm' : tf.includes('H') ? 'h' : 'd'}`;
    list.push({ time, open, high, low, close, volume });
    currentPrice = close;
  }
  return list;
};

export const ChartTab: React.FC<ChartTabProps> = ({ tickers }) => {
  const [selectedSymbol, setSelectedSymbol] = useState('BTCUSD');
  const [selectedTF, setSelectedTF] = useState('D');
  const [chartType, setChartType] = useState<'candle' | 'line' | 'area'>('candle');
  const [activeIndicators, setActiveIndicators] = useState<string[]>(['EMA']);
  const [drawnLines, setDrawnLines] = useState<{ x1: number; y1: number; x2: number; y2: number; color: string }[]>([]);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [drawingStart, setDrawingStart] = useState<{ x: number; y: number } | null>(null);

  const containerRef = useRef<SVGSVGElement>(null);

  const activeTicker = tickers.find((t) => t.symbol === selectedSymbol) || tickers[0];
  const chartData = generateMockChartData(selectedSymbol, selectedTF, activeTicker.price);

  // Clear drawings on symbol swap
  useEffect(() => {
    setDrawnLines([]);
  }, [selectedSymbol]);

  // Dimension scaling helpers for SVG
  const width = 800;
  const height = 360;
  const paddingLeft = 15;
  const paddingRight = 75; // leave room for price scale
  const paddingTop = 40;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const minPrice = Math.min(...chartData.map((d) => d.low)) * 0.98;
  const maxPrice = Math.max(...chartData.map((d) => d.high)) * 1.02;

  const getX = (index: number) => {
    return paddingLeft + (index / (chartData.length - 1)) * chartWidth;
  };

  const getY = (price: number) => {
    return height - paddingBottom - ((price - minPrice) / (maxPrice - minPrice)) * chartHeight;
  };

  // Interaction handlers for custom drawing
  const handleSvgMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDrawingMode || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * width;
    const y = ((e.clientY - rect.top) / rect.height) * height;
    setDrawingStart({ x, y });
  };

  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    // unused for now, or can be used for visual line preview
  };

  const handleSvgMouseUp = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDrawingMode || !drawingStart || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * width;
    const y = ((e.clientY - rect.top) / rect.height) * height;

    setDrawnLines((prev) => [
      ...prev,
      {
        x1: drawingStart.x,
        y1: drawingStart.y,
        x2: x,
        y2: y,
        color: '#D14D28',
      },
    ]);
    setDrawingStart(null);
  };

  const toggleIndicator = (ind: string) => {
    setActiveIndicators((prev) =>
      prev.includes(ind) ? prev.filter((i) => i !== ind) : [...prev, ind]
    );
  };

  // Generate continuous line path for Line/Area chart types
  const linePoints = chartData
    .map((d, i) => `${getX(i)},${getY(d.close)}`)
    .join(' ');

  const areaPoints = `${getX(0)},${getY(minPrice)} ${linePoints} ${getX(
    chartData.length - 1
  )},${getY(minPrice)}`;

  // Calculate Moving Average series path (e.g. 5-period SMA)
  const calculateSMA = (period: number) => {
    const points: string[] = [];
    for (let i = period - 1; i < chartData.length; i++) {
      let sum = 0;
      for (let j = 0; j < period; j++) {
        sum += chartData[i - j].close;
      }
      points.push(`${getX(i)},${getY(sum / period)}`);
    }
    return points.join(' ');
  };

  return (
    <div className="glass-card rounded-sm p-6 border border-[#1A1A1A]/10 space-y-4">
      {/* Chart Control Toolbar */}
      <div className="flex flex-wrap justify-between items-center gap-3 bg-[#EBE9E4] p-3 rounded-sm border border-[#1A1A1A]/10">
        <div className="flex items-center gap-2.5">
          {/* Symbol Select dropdown */}
          <select
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            className="bg-[#F5F4F0] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3 py-1.5 outline-none text-[#1A1A1A] font-bold tracking-wider"
          >
            {tickers.map((t) => (
              <option key={t.symbol} value={t.symbol}>
                {t.symbol}
              </option>
            ))}
          </select>

          {/* Timeframe intervals */}
          <div className="flex bg-[#F5F4F0] rounded-sm border border-[#1A1A1A]/15 overflow-hidden">
            {['15m', '1H', '4H', 'D', 'W', 'M'].map((tf) => (
              <button
                key={tf}
                onClick={() => setSelectedTF(tf)}
                className={`px-3 py-1.5 text-[10px] font-bold tracking-widest transition-all cursor-pointer font-mono ${
                  selectedTF === tf ? 'bg-[#1A1A1A] text-white' : 'text-text-secondary hover:text-[#1A1A1A]'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          {/* Chart visual type selector */}
          <div className="flex bg-[#F5F4F0] rounded-sm border border-[#1A1A1A]/15 overflow-hidden">
            <button
              onClick={() => setChartType('candle')}
              className={`p-1.5 transition-all cursor-pointer ${
                chartType === 'candle' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
              }`}
              title="Candlestick Chart"
            >
              <BarChart2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setChartType('line')}
              className={`p-1.5 transition-all cursor-pointer ${
                chartType === 'line' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
              }`}
              title="Line Chart"
            >
              <LineChart className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Indicators and Drawings menu */}
        <div className="flex items-center gap-2">
          {/* Indicators Toggle */}
          <div className="flex gap-1.5">
            {['EMA', 'Bollinger'].map((ind) => {
              const active = activeIndicators.includes(ind);
              return (
                <button
                  key={ind}
                  onClick={() => toggleIndicator(ind)}
                  className={`px-2.5 py-1 rounded-sm text-[10px] font-bold border transition-all cursor-pointer font-mono ${
                    active
                      ? 'bg-[#D14D28]/15 text-[#D14D28] border-[#D14D28]'
                      : 'bg-[#F5F4F0] border-[#1A1A1A]/15 text-text-secondary hover:text-[#1A1A1A]'
                  }`}
                >
                  {ind}
                </button>
              );
            })}
          </div>

          <span className="h-6 w-px bg-[#1A1A1A]/10" />

          {/* Draw Tool Button */}
          <button
            onClick={() => setIsDrawingMode(!isDrawingMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-[10px] font-bold border transition-all cursor-pointer font-mono ${
              isDrawingMode
                ? 'bg-[#D14D28]/15 text-[#D14D28] border-[#D14D28]'
                : 'bg-[#F5F4F0] border-[#1A1A1A]/15 text-text-secondary hover:text-[#1A1A1A]'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            {isDrawingMode ? 'Drawing... (Click & Drag)' : 'Draw Line'}
          </button>

          {/* Erase drawings button */}
          {drawnLines.length > 0 && (
            <button
              onClick={() => setDrawnLines([])}
              className="p-1.5 rounded hover:bg-[#1A1A1A]/5 text-text-secondary hover:text-[#D14D28] cursor-pointer"
              title="Clear drawings"
            >
              <Eraser className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main SVG Charting Canvas */}
      <div className="relative bg-[#1E1D1A] rounded-sm overflow-hidden border border-[#1A1A1A]/15 select-none">
        
        {/* Dynamic watermarked details inside canvas */}
        <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none opacity-[0.02]">
          <span className="font-serif font-bold text-7xl uppercase text-white">{selectedSymbol}</span>
          <span className="font-mono text-sm uppercase tracking-widest font-bold text-white">TradingView Editorial Terminal</span>
        </div>

        {/* Legend overlays */}
        <div className="absolute top-4 left-5 pointer-events-none space-y-1 z-10 font-mono">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-white">{selectedSymbol}</span>
            <span className="text-[9px] text-[#BCB8B1] bg-white/5 px-1 rounded-sm uppercase">{selectedTF}</span>
            <span className={`text-xs font-bold ${activeTicker.changePercent >= 0 ? 'text-[#1E6B50]' : 'text-[#D14D28]'}`}>
              {activeTicker.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
          {chartType === 'candle' && (
            <div className="flex gap-2 text-[9px] text-[#BCB8B1]/65">
              <span>O <span className="text-white font-semibold">{(chartData[chartData.length - 1].open).toFixed(2)}</span></span>
              <span>H <span className="text-white font-semibold">{(chartData[chartData.length - 1].high).toFixed(2)}</span></span>
              <span>L <span className="text-white font-semibold">{(chartData[chartData.length - 1].low).toFixed(2)}</span></span>
              <span>C <span className="text-white font-semibold">{(chartData[chartData.length - 1].close).toFixed(2)}</span></span>
            </div>
          )}
        </div>

        {/* SVG Node */}
        <svg
          ref={containerRef}
          width="100%"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto cursor-crosshair overflow-visible"
          onMouseDown={handleSvgMouseDown}
          onMouseMove={handleSvgMouseMove}
          onMouseUp={handleSvgMouseUp}
        >
          {/* Horizontal grid lines */}
          {Array.from({ length: 5 }).map((_, i) => {
            const price = minPrice + (i / 4) * (maxPrice - minPrice);
            const y = getY(price);
            return (
              <g key={i}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={width - paddingRight}
                  y2={y}
                  stroke="#33312C"
                  strokeWidth={0.8}
                  strokeDasharray="4 4"
                />
                {/* Price tag */}
                <text
                  x={width - paddingRight + 8}
                  y={y + 3}
                  fill="#BCB8B1"
                  fontSize={9}
                  fontFamily="monospace"
                  className="font-bold opacity-75"
                >
                  {price.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                </text>
              </g>
            );
          })}

          {/* Time axis scale indicators */}
          {chartData.map((d, i) => {
            if (i % 4 !== 0) return null;
            const x = getX(i);
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={paddingTop}
                  x2={x}
                  y2={height - paddingBottom}
                  stroke="#33312C"
                  strokeWidth={0.8}
                  strokeDasharray="4 4"
                />
                <text
                  x={x}
                  y={height - paddingBottom + 16}
                  fill="#BCB8B1"
                  fontSize={8}
                  fontFamily="monospace"
                  textAnchor="middle"
                  className="font-bold opacity-75"
                >
                  {d.time}
                </text>
              </g>
            );
          })}

          {/* Indicators Overlays - EMA (Exponential Moving Average) */}
          {activeIndicators.includes('EMA') && (
            <polyline
              fill="none"
              stroke="#D14D28"
              strokeWidth={1.5}
              points={calculateSMA(5)} // simulate with SMA(5)
            />
          )}

          {/* Bollinger Bands Fill */}
          {activeIndicators.includes('Bollinger') && (
            <>
              <polyline
                fill="none"
                stroke="#3A758C"
                strokeWidth={1.2}
                strokeDasharray="3 3"
                points={calculateSMA(3)}
              />
              <polyline
                fill="none"
                stroke="#3A758C"
                strokeWidth={1.2}
                strokeDasharray="3 3"
                points={calculateSMA(7)}
              />
            </>
          )}

          {/* Visual representations (Candlesticks, Line, or Area) */}
          {chartType === 'area' && (
            <polygon
              fill="url(#area-gradient)"
              points={areaPoints}
              opacity={0.12}
            />
          )}

          {(chartType === 'line' || chartType === 'area') && (
            <polyline
              fill="none"
              stroke="#D14D28"
              strokeWidth={2}
              points={linePoints}
            />
          )}

          {chartType === 'candle' &&
            chartData.map((d, i) => {
              const x = getX(i);
              const isGreen = d.close >= d.open;
              const openY = getY(d.open);
              const closeY = getY(d.close);
              const highY = getY(d.high);
              const lowY = getY(d.low);

              const candleTop = Math.min(openY, closeY);
              const candleHeight = Math.max(Math.abs(openY - closeY), 2); // ensure candle has visible thickness

              const color = isGreen ? '#1E6B50' : '#D14D28';

              return (
                <g key={i} className="hover:opacity-85 transition-opacity">
                  {/* Wick */}
                  <line
                    x1={x}
                    y1={highY}
                    x2={x}
                    y2={lowY}
                    stroke={color}
                    strokeWidth={1.5}
                  />
                  {/* Real body */}
                  <rect
                    x={x - 4}
                    y={candleTop}
                    width={8}
                    height={candleHeight}
                    fill={color}
                    stroke={color}
                    strokeWidth={0.5}
                    rx={0.5}
                  />
                </g>
              );
            })}

          {/* Custom User Drawn Lines */}
          {drawnLines.map((line, idx) => (
            <line
              key={idx}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke={line.color}
              strokeWidth={2}
              strokeDasharray="2 2"
              className="animate-pulse"
            />
          ))}

          {/* Gradient definitions for SVGs */}
          <defs>
            <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D14D28" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#D14D28" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="flex justify-between items-center text-[10px] text-text-secondary px-1 font-mono uppercase tracking-wide">
        <span>Draw mode status: {isDrawingMode ? 'Click and drag on chart to draw a support line' : 'Draw mode inactive'}</span>
        <span className="font-bold text-[#D14D28]">Interactive TradingView Engine</span>
      </div>
    </div>
  );
};
export default ChartTab;
