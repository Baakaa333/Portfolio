/**
 * Formats synthetic network telemetry entries in tcpdump / Wireshark summary notation.
 */
export function formatPacketLine({
  timestampIso = new Date().toISOString(),
  protocol = 'TCP',
  srcIp = '10.0.0.42',
  srcPort = 443,
  dstIp = '192.168.1.1',
  dstPort = 52814,
  length = 64,
} = {}) {
  const timePart = String(timestampIso).split('T')[1]?.slice(0, 12) || '00:00:00.000';
  const proto = String(protocol).toUpperCase();
  return `${timePart} IP ${srcIp}.${srcPort} > ${dstIp}.${dstPort}: ${proto}, length ${length}`;
}