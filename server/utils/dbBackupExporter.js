/**
 * dbBackupExporter.js
 * Institutional JSON collection snapshot exporter & manifest generator
 * for disaster recovery and offline academic archiving.
 * Manish Regar | Remote Classroom for Rural Colleges
 */

const crypto = require("crypto");

/**
 * Builds a deterministic SHA-256 checksum for a serialized snapshot payload.
 */
function computeSnapshotChecksum(jsonPayload) {
  return crypto.createHash("sha256").update(jsonPayload, "utf8").digest("hex");
}

/**
 * Serializes a collection's documents into a portable backup envelope
 * with record count, export timestamp, and integrity checksum.
 */
function createCollectionSnapshot(collectionName, documents = []) {
  const exportedAt = new Date().toISOString();
  const safeDocs = Array.isArray(documents) ? documents : [];
  const serializedRecords = JSON.stringify(safeDocs);
  const checksum = computeSnapshotChecksum(serializedRecords);

  return {
    collection: collectionName,
    exportedAt,
    recordCount: safeDocs.length,
    checksum,
    records: safeDocs,
  };
}

/**
 * Builds a summary manifest across multiple collection snapshots.
 */
function buildBackupManifest(snapshots = []) {
  const totalRecords = snapshots.reduce((sum, snap) => sum + (snap.recordCount || 0), 0);
  return {
    service: "GyaanSetu Rural Classroom",
    generatedAt: new Date().toISOString(),
    collectionCount: snapshots.length,
    totalRecords,
    collections: snapshots.map((snap) => ({
      collection: snap.collection,
      recordCount: snap.recordCount,
      checksum: snap.checksum,
      exportedAt: snap.exportedAt,
    })),
  };
}

module.exports = {
  computeSnapshotChecksum,
  createCollectionSnapshot,
  buildBackupManifest,
};
