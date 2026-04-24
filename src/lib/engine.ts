/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NetworkMetrics, OptimizationMetadata } from '../types';

class UltraSpeedEngine {
  private metrics: NetworkMetrics = {
    bandwidth: 940,
    latency: 12,
    packetLoss: 0.01,
    jitter: 2
  };

  private metadata: OptimizationMetadata = {
    mode: 'Balanced',
    efficiency: 88,
    cpuLoad: 12,
    memoryUsage: 256
  };

  public getLiveMetrics(): NetworkMetrics {
    // Add jitter to simulate real network
    return {
      bandwidth: this.metrics.bandwidth + (Math.random() * 10 - 5),
      latency: Math.max(1, this.metrics.latency + (Math.random() * 4 - 2)),
      packetLoss: Math.abs(this.metrics.packetLoss + (Math.random() * 0.02 - 0.01)),
      jitter: Math.max(0, this.metrics.jitter + (Math.random() * 2 - 1))
    };
  }

  public setMode(mode: OptimizationMetadata['mode']) {
    this.metadata.mode = mode;
    switch (mode) {
      case 'Ultra':
        this.metrics.bandwidth = 1200;
        this.metrics.latency = 4;
        this.metadata.efficiency = 99;
        break;
      case 'Gaming':
        this.metrics.latency = 2;
        this.metrics.bandwidth = 500;
        this.metadata.efficiency = 94;
        break;
      case 'Streaming':
        this.metrics.bandwidth = 2500;
        this.metrics.latency = 25;
        this.metadata.efficiency = 92;
        break;
      default:
        this.metrics.bandwidth = 940;
        this.metrics.latency = 12;
        this.metadata.efficiency = 88;
    }
  }

  public getMetadata(): OptimizationMetadata {
    return {
      ...this.metadata,
      cpuLoad: this.metadata.mode === 'Ultra' ? 45 + Math.random() * 10 : 12 + Math.random() * 5,
      memoryUsage: this.metadata.mode === 'Ultra' ? 1024 + Math.random() * 100 : 256 + Math.random() * 20
    };
  }
}

export const engine = new UltraSpeedEngine();
