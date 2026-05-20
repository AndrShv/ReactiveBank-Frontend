import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { chartData } from '@/src/constants/finance-data';

type MiniLineChartProps = {
  width?: number;
  height?: number;
};

export function MiniLineChart({ width = 158, height = 74 }: MiniLineChartProps) {
  const max = Math.max(...chartData);
  const min = Math.min(...chartData);
  const points = chartData.map((value, index) => {
    const x = (index / (chartData.length - 1)) * width;
    const y = height - ((value - min) / (max - min)) * (height - 10) - 5;
    return `${x},${y}`;
  });
  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point}`).join(' ');
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Defs>
        <LinearGradient id="line" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#22D3EE" />
          <Stop offset="0.55" stopColor="#7C3AED" />
          <Stop offset="1" stopColor="#34D399" />
        </LinearGradient>
        <LinearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#22D3EE" stopOpacity="0.28" />
          <Stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
        </LinearGradient>
      </Defs>
      <Path d={areaPath} fill="url(#area)" />
      <Path d={linePath} fill="none" stroke="url(#line)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
