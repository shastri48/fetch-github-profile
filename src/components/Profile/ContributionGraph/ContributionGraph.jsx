import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import styles from './ContributionGraph.module.css';

/**
 * ContributionGraph component - displays GitHub-style contribution heatmap using ECharts
 * @param {Object} props - Component props
 * @param {Object} props.contributions - Contribution data with graph and total
 */
const ContributionGraph = ({ contributions }) => {
  /**
   * Transform contribution data for ECharts heatmap
   */
  const chartData = useMemo(() => {
    if (!contributions || !contributions.graph) {
      return { data: [], days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
    }
    
    const data = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    contributions.graph.weeks.forEach((week, weekIndex) => {
      week.forEach((day, dayIndex) => {
        // ECharts heatmap format: [x, y, value]
        data.push([weekIndex, dayIndex, day.count]);
      });
    });
    
    return { data, days };
  }, [contributions]);

  if (!contributions) return null;

  const { total, year, graph } = contributions;

  /**
   * ECharts configuration for GitHub-style contribution graph
   */
  const option = {
    tooltip: {
      position: 'top',
      formatter: (params) => {
        const weekIndex = params.value[0];
        const dayIndex = params.value[1];
        const count = params.value[2];
        const day = graph.weeks[weekIndex][dayIndex];
        const date = new Date(day.date).toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        });
        return `<strong>${count} contributions</strong><br/>${date}`;
      },
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
      borderColor: '#333',
      textStyle: {
        color: '#fff',
        fontSize: 12
      }
    },
    grid: {
      left: 30,
      right: 10,
      top: 2,
      bottom: 2,
      containLabel: true,
      height: 90  // Fixed height for 7 days with square cells
    },
    xAxis: {
      type: 'category',
      data: Array.from({ length: 52 }, (_, i) => i),
      position: 'top',
      splitArea: {
        show: false
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        show: false
      }
    },
    yAxis: {
      type: 'category',
      data: chartData.days,
      splitArea: {
        show: false
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        fontSize: 9,
        color: '#57606a',
        interval: 0,
        margin: 5,
        formatter: (value, index) => {
          // Show only Mon, Wed, Fri
          if (index === 1 || index === 3 || index === 5) {
            return value;
          }
          return '';
        }
      }
    },
    visualMap: {
      min: 0,
      max: 10,
      show: false,
      inRange: {
        color: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39']
      }
    },
    series: [{
      name: 'Contributions',
      type: 'heatmap',
      data: chartData.data,
      itemStyle: {
        borderColor: '#ffffff',
        borderWidth: 2,
        borderRadius: 2
      },
      emphasis: {
        itemStyle: {
          borderColor: '#333',
          borderWidth: 1
        }
      },
      label: {
        show: false
      },
      // Make cells square
      coordinateSystem: 'cartesian2d'
    }]
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {total} contributions in the last year
        </h2>
        <span className={styles.contributionSettings}>Contribution settings</span>
      </div>
      
      <div className={styles.container}>
        <div className={styles.graphContainer}>
          {/* Month Labels */}
          <div className={styles.monthLabels}>
            {graph.months.map((month, index) => (
              <span key={index} className={styles.monthLabel}>{month}</span>
            ))}
          </div>

          {/* ECharts Heatmap */}
          <div className={styles.echartsWrapper}>
            <ReactECharts 
              option={option} 
              style={{ height: '120px', width: '100%', minWidth: '700px' }}
              opts={{ renderer: 'canvas', resize: true }}
            />
          </div>

          {/* Legend Footer */}
          <div className={styles.legendFooter}>
            <a href="#" className={styles.footer}>
              Learn how we count contributions
            </a>
            <div className={styles.legend}>
              <span className={styles.legendLabel}>Less</span>
              <div className={`${styles.legendBox} ${styles.level0}`}></div>
              <div className={`${styles.legendBox} ${styles.level1}`}></div>
              <div className={`${styles.legendBox} ${styles.level2}`}></div>
              <div className={`${styles.legendBox} ${styles.level3}`}></div>
              <div className={`${styles.legendBox} ${styles.level4}`}></div>
              <span className={styles.legendLabel}>More</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContributionGraph;
