CREATE DATABASE  IF NOT EXISTS `equipment_rental_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `equipment_rental_db`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: equipment_rental_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `booking_items`
--

DROP TABLE IF EXISTS `booking_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `booking_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `booking_id` bigint NOT NULL,
  `equipment_id` bigint NOT NULL,
  `quantity` int NOT NULL,
  `daily_rate` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `booking_id` (`booking_id`),
  KEY `equipment_id` (`equipment_id`),
  CONSTRAINT `booking_items_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`),
  CONSTRAINT `booking_items_ibfk_2` FOREIGN KEY (`equipment_id`) REFERENCES `equipment` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `booking_items`
--

LOCK TABLES `booking_items` WRITE;
/*!40000 ALTER TABLE `booking_items` DISABLE KEYS */;
INSERT INTO `booking_items` VALUES (1,1,1,1,1500.00),(2,2,1,1,1500.00),(3,3,1,1,1500.00),(4,4,2,1,1200.00),(5,5,4,1,200.00),(6,6,2,1,1200.00),(7,7,6,1,2500.00);
/*!40000 ALTER TABLE `booking_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookings`
--

DROP TABLE IF EXISTS `bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookings` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `customer_id` bigint NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `total_amount` decimal(10,2) DEFAULT NULL,
  `deposit_amount` decimal(10,2) DEFAULT NULL,
  `status` varchar(30) DEFAULT 'PENDING',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `customer_id` (`customer_id`),
  CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookings`
--

LOCK TABLES `bookings` WRITE;
/*!40000 ALTER TABLE `bookings` DISABLE KEYS */;
INSERT INTO `bookings` VALUES (1,1,'2026-12-01','2026-12-03',3000.00,5000.00,'RETURNED','2026-11-29 09:25:48'),(2,10,'2026-12-10','2027-01-01',33000.00,5000.00,'RETURNED','2026-12-03 09:20:24'),(3,11,'2026-12-10','2026-12-12',3000.00,5000.00,'COMPLETED','2026-12-03 09:22:33'),(4,12,'2026-12-08','2026-12-15',8400.00,5000.00,'COMPLETED','2026-12-03 14:01:27'),(5,12,'2026-12-08','2026-12-12',800.00,1000.00,'APPROVED','2026-12-05 16:42:29'),(6,13,'2026-12-12','2026-12-24',14400.00,5000.00,'COMPLETED','2026-12-05 19:16:46'),(7,13,'2026-12-14','2026-12-21',17500.00,10000.00,'APPROVED','2026-12-06 10:35:31');
/*!40000 ALTER TABLE `bookings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Photography'),(2,'Computers'),(3,'Presentation'),(4,'Accessories'),(5,'Audio'),(6,'Aerial Photography'),(7,'Power Tools'),(8,'Photography'),(9,'Computers'),(10,'Presentation'),(11,'Accessories'),(12,'Audio'),(13,'Aerial Photography'),(14,'Power Tools');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `equipment`
--

DROP TABLE IF EXISTS `equipment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `equipment` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `description` text,
  `category_id` bigint DEFAULT NULL,
  `daily_rate` decimal(10,2) NOT NULL,
  `deposit_amount` decimal(10,2) NOT NULL,
  `total_quantity` int NOT NULL,
  `available_quantity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `equipment_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `equipment`
--

LOCK TABLES `equipment` WRITE;
/*!40000 ALTER TABLE `equipment` DISABLE KEYS */;
INSERT INTO `equipment` VALUES (1,'Canon DSLR Camera','Professional DSLR camera for photography',NULL,1500.00,5000.00,10,11),(2,'Laptop','High performance laptop for office and professional work',2,1200.00,5000.00,8,8),(3,'Projector','HD projector for presentations and events',3,800.00,3000.00,5,5),(4,'Tripod','Professional adjustable camera tripod',4,200.00,1000.00,10,9),(5,'Speaker','Portable Bluetooth speaker for events',5,500.00,2000.00,8,8),(6,'Drone','Professional aerial photography drone',6,2500.00,10000.00,4,3),(7,'Wireless Microphone','Wireless microphone for recording and events',5,400.00,1500.00,8,8),(8,'LED Ring Light','LED ring light for photography and video recording',4,250.00,1000.00,10,10),(9,'DJ Sound System','Professional DJ sound system for parties and events',5,1800.00,7000.00,3,3),(10,'Power Drill Machine','Cordless power drill for construction and repair work',7,350.00,1500.00,6,6),(21,'Sony Projector','HD projector for presentations and events',NULL,1200.00,3000.00,5,5);
/*!40000 ALTER TABLE `equipment` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `equipment_issues`
--

DROP TABLE IF EXISTS `equipment_issues`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `equipment_issues` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `booking_id` bigint NOT NULL,
  `equipment_id` bigint NOT NULL,
  `quantity` int NOT NULL,
  `issued_by` bigint DEFAULT NULL,
  `issue_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `condition_at_issue` varchar(255) DEFAULT NULL,
  `status` varchar(30) DEFAULT 'ISSUED',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `equipment_issues`
--

LOCK TABLES `equipment_issues` WRITE;
/*!40000 ALTER TABLE `equipment_issues` DISABLE KEYS */;
INSERT INTO `equipment_issues` VALUES (1,1,1,1,2,'2026-11-29 10:52:11','Good condition','RETURNED'),(2,1,1,1,3,'2026-12-05 17:12:08','Good condition','RETURNED'),(3,2,1,1,3,'2026-12-05 17:17:07','good condition','RETURNED'),(4,3,1,1,3,'2026-12-05 17:21:28','good condition','RETURNED'),(5,4,2,1,3,'2026-12-05 17:24:25','goodcondition','RETURNED'),(6,6,2,1,3,'2026-12-05 19:25:20','good condition','RETURNED');
/*!40000 ALTER TABLE `equipment_issues` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `equipment_returns`
--

DROP TABLE IF EXISTS `equipment_returns`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `equipment_returns` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `issue_id` bigint NOT NULL,
  `booking_id` bigint NOT NULL,
  `equipment_id` bigint NOT NULL,
  `quantity` int NOT NULL,
  `returned_by` bigint DEFAULT NULL,
  `return_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `condition_at_return` varchar(255) DEFAULT NULL,
  `damage_charges` decimal(10,2) DEFAULT '0.00',
  `status` varchar(30) DEFAULT 'RETURNED',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `equipment_returns`
--

LOCK TABLES `equipment_returns` WRITE;
/*!40000 ALTER TABLE `equipment_returns` DISABLE KEYS */;
INSERT INTO `equipment_returns` VALUES (1,1,1,1,1,2,'2026-11-29 14:15:20','Good condition',0.00,'RETURNED'),(2,2,1,1,1,3,'2026-12-05 17:14:08','Good condition',0.00,'RETURNED'),(3,3,2,1,1,3,'2026-12-05 17:17:19','good condition',0.00,'RETURNED'),(4,4,3,1,1,3,'2026-12-05 17:24:45','good condition',0.00,'RETURNED'),(5,5,4,2,1,3,'2026-12-05 17:30:08','good condition',0.00,'RETURNED'),(6,6,6,2,1,3,'2026-12-05 19:25:37','good condition',0.00,'RETURNED');
/*!40000 ALTER TABLE `equipment_returns` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `booking_id` bigint NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_type` varchar(30) NOT NULL,
  `payment_status` varchar(30) DEFAULT 'PENDING',
  `payment_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `booking_id` (`booking_id`),
  CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
INSERT INTO `payments` VALUES (1,1,5000.00,'DEPOSIT','SUCCESS','2026-11-29 14:29:07'),(2,4,5000.00,'DEPOSIT','SUCCESS','2026-12-03 15:31:25'),(3,4,5000.00,'DEPOSIT','SUCCESS','2026-12-04 07:46:11');
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `return_inspections`
--

DROP TABLE IF EXISTS `return_inspections`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `return_inspections` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `booking_id` bigint NOT NULL,
  `condition_notes` text,
  `damage_charge` decimal(10,2) DEFAULT '0.00',
  `missing_item_charge` decimal(10,2) DEFAULT '0.00',
  `final_refund` decimal(10,2) DEFAULT '0.00',
  `inspected_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `booking_id` (`booking_id`),
  CONSTRAINT `return_inspections_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `return_inspections`
--

LOCK TABLES `return_inspections` WRITE;
/*!40000 ALTER TABLE `return_inspections` DISABLE KEYS */;
INSERT INTO `return_inspections` VALUES (1,1,'Equipment returned with minor damage',1000.00,500.00,3500.00,'2026-11-29 14:43:53'),(2,3,'good condition',0.00,0.00,0.00,'2026-12-05 17:26:15'),(3,4,'good condition',0.00,0.00,10000.00,'2026-12-05 17:30:54'),(4,6,'good condition',0.00,0.00,0.00,'2026-12-05 19:27:31');
/*!40000 ALTER TABLE `return_inspections` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('CUSTOMER','ADMIN','RENTAL_MANAGER','INVENTORY_STAFF') NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Test Customer','testcustomer@gmail.com','$2a$10$ggHmnNHW3DPG4lxNmZDUqOBNF3lbUTrmCkGjUBZDR74VmoE2ukBOq','ADMIN','9876543210','2026-11-29 06:48:12'),(2,'JWT Test Customer','jwttest@gmail.com','$2a$10$HKbYb6GfUDR0v0gHH5zyAOL6.9e/Q6awEBKIfLWEeARpGta7Z5S1C','RENTAL_MANAGER','9876543210','2026-11-29 17:25:10'),(3,'Nikhil Raut','rautnikhil347@gmail.com','$2a$10$rVmnnCimFWeZul1Szcywfe/Z5OFAXBUOyu1Fj0.a/pFBX87BArtHG','INVENTORY_STAFF','7058368499','2026-12-01 09:58:14'),(4,'Niranjan Raut','niranjan.raut17@gmail.com','$2a$10$62qABcIlttJ2f32O5VfJ4eoM5xk4Nll77G4d3tq6bCi21vpUOkLWy','CUSTOMER','08983221199','2026-12-02 08:23:58'),(5,'abc','abcd12@gmail.com','$2a$10$NrSOfUeuqgSum1boubx6ruP0azLKb247DUUHa9xuqELlf1u1ZzluO','CUSTOMER','8674957478','2026-12-02 08:25:36'),(6,'Sarthak Raut','sarthak123@gmail.com','$2a$10$j/eOsWGLklNtamIE5OFAbuPu2dicD8JV0X8ZUVHwfrvBmgGj2GRLG','CUSTOMER','7058354899','2026-12-03 08:00:11'),(7,'Sarthak Raut','sarthak890@gmail.com','$2a$10$QTeYpbtAV7sQRDpg5cMKouUBaKF8.SjM34maUZqEHCOfphBUJgnjS','CUSTOMER','8945672345','2026-12-03 08:02:04'),(10,'Vedika Kakde','vedika2005@gmail.com','$2a$10$08wge1tHbvSC5VODWA/u3u1f2kB.iwYkoiqosvhAq1d3HiznqBXY6','CUSTOMER','9822321199','2026-12-03 08:43:37'),(11,'Sakshi Bhosale','sakshi23@gmail.com','$2a$10$a9AU.k2uVY/G6CrMCyR9CeNs.sLTT.e9YPMlB.b.pSBU1s5eQnJHu','CUSTOMER','8896774578','2026-12-03 09:21:34'),(12,'Abhinav Talpe','abhinav45@gmail.com','$2a$10$GA8NRnKR4QfLkaL0DvHHR.IFAJWH7.9j/vGzWUCjDPH2Bsj6dIlzi','CUSTOMER','8955652544','2026-12-03 13:59:36'),(13,'sejal patil','sejal07@gmail.com','$2a$10$JJEkQj2VflRcFv/pFyibD.5VTJmG9GB1YX8143oADNVp5lEwICu4m','CUSTOMER','9855654525','2026-12-05 19:12:01'),(14,'Arti Chauvan','artichauhan@gmail.com','$2a$10$fvGwAKT1wTrXZSf72LmYJOZybIjfSyOZOVBFi5Zz/xiMDTT1tECsm','CUSTOMER','9789564056','2026-12-06 07:24:50');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-07 20:37:15
