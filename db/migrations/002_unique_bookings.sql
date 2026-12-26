-- Enforce one booking per slot and one booking per hold across all servers.
CREATE UNIQUE INDEX bookings_unique_slot ON bookings (slot_id);
CREATE UNIQUE INDEX bookings_unique_hold ON bookings (hold_id);
