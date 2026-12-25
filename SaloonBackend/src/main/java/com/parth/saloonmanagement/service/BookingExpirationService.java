package com.parth.saloonmanagement.service;

import com.parth.saloonmanagement.entity.Booking;
import com.parth.saloonmanagement.entity.BookingStatus;
import com.parth.saloonmanagement.repository.BookingRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingExpirationService {

    private static final Logger logger = LoggerFactory.getLogger(BookingExpirationService.class);
    private static final int EXPIRATION_HOURS = 24;

    private final BookingRepository bookingRepository;

    public BookingExpirationService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    @Scheduled(fixedRate = 3600000) // Run every hour (in milliseconds)
    @Transactional
    public void expirePendingBookings() {
        LocalDateTime expirationThreshold = LocalDateTime.now().minusHours(EXPIRATION_HOURS);

        List<Booking> expiredBookings = bookingRepository.findByStatusAndStartTimeBefore(
                BookingStatus.PENDING,
                expirationThreshold
        );

        if (!expiredBookings.isEmpty()) {
            logger.info("Found {} pending bookings to expire", expiredBookings.size());

            for (Booking booking : expiredBookings) {
                booking.setStatus(BookingStatus.CANCELLED);
                bookingRepository.save(booking);
                logger.info("Expired booking ID: {} for user: {} at salon: {}",
                        booking.getId(),
                        booking.getUser().getEmail(),
                        booking.getTenant().getName());
            }

            logger.info("Successfully expired {} bookings", expiredBookings.size());
        } else {
            logger.debug("No pending bookings to expire");
        }
    }
}
