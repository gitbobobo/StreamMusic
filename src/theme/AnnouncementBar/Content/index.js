import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import styles from "./styles.module.css";

export default function AnnouncementBarContent({ className }) {
  const { i18n } = useDocusaurusContext();
  const website =
    i18n.currentLocale === "zh-Hans"
      ? "https://app.musiver.cn/zh-Hans/"
      : "https://app.musiver.cn/";

  return (
    <div className={className}>
      <div className={styles.content}>
        <Translate id="announcement.musiver2.launch">
          音流 2.0 已上架，优惠活动进行中。
        </Translate>{" "}
        <Link href={website} className={styles.link}>
          <Translate id="announcement.musiver2.website">访问新版官网</Translate>
        </Link>
      </div>
    </div>
  );
}
