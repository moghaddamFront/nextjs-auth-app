"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button/Button";
import styles from "./dashboard.module.scss";

export default function DashboardPage() {
  const { user, logout, checkAuth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!checkAuth()) {
      router.replace("/auth");
    }
  }, [checkAuth, router]);

  if (!user) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.userInfo}>
          <img
            src={user.picture.large}
            alt="Profile"
            className={styles.avatar}
          />
          <div className={styles.userDetails}>
            <h1 className={styles.welcome}>Welcome to the Dashboard</h1>
            <p className={styles.userName}>
              {user.name.first} {user.name.last}
            </p>
          </div>
        </div>

        <Button variant="outline" onClick={logout} className={styles.logoutBtn}>
          خروج
        </Button>
      </div>

      <div className={styles.content}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>اطلاعات کاربری</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.label}>ایمیل:</span>
              <span className={styles.value}>{user.email}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>تلفن:</span>
              <span className={styles.value}>{user.phone}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>شهر:</span>
              <span className={styles.value}>{user.location.city}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>کشور:</span>
              <span className={styles.value}>{user.location.country}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
