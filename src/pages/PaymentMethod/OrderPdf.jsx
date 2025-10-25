import React from "react";
import { Document, Page, Text, View, Image, StyleSheet, Font } from "@react-pdf/renderer";
import Logo from "../../assets/order/Logo.png";
import bgTop from "../../assets/order/PIC-1.png";
import bgBottom from "../../assets/order/11504087.png";
import banglaFont from "../../assets/fonts/TiroBangla-Regular.ttf";

// Register Bangla font
Font.register({
  family: "Siyamrupali",
  src: banglaFont,
});

// Modern PDF Styles
const styles = StyleSheet.create({
  page: {
    padding: 25,
    fontSize: 12,
    fontFamily: "Siyamrupali",
    backgroundColor: "#f9f9f9",
    position: "relative",
  },
  Logo: {
    width: 120,
    height: 60,
    objectFit: "contain",
    marginBottom: 20,
    alignSelf: "center",
  },
  backgroundTop: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "50%",
    opacity: 0.2,
  },
  backgroundBottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "50%",
    opacity: 0.2,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#e60023",
    marginBottom: 5,
  },
  subHeading: {
    fontSize: 14,
    textAlign: "center",
    color: "#333",
    marginBottom: 20,
  },
  section: {
    marginBottom: 15,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
    padding: 6,
    backgroundColor: "#1f1f1f",
    color: "#ffffff",
    borderRadius: 6,
  },
  productsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e60023",
    paddingBottom: 4,
    marginBottom: 8,
  },
  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
    borderBottomWidth: 0.2,
    borderBottomColor: "#e60023",
  },
  productImage: {
    width: 50,
    height: 50,
    borderRadius: 6,
  },
  productInfo: {
    width: "40%",
    flexDirection: "row",
    alignItems: "center",
  },
  productDetails: {
    marginLeft: 8,
  },
  productTitle: {
    fontSize: 11,
    fontWeight: "600",
  },
  productMeta: {
    fontSize: 9,
    color: "#555",
  },
  centerText: {
    width: "15%",
    textAlign: "center",
    fontSize: 10,
  },
  totals: {
    marginTop: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    backgroundColor: "#fbfcfc",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  bold: {
    fontWeight: "bold",
  },
  footer: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 10,
    color: "#333",
    lineHeight: 1.3,
  },
});

const OrderPdf = ({ order }) => {
  const orderDate = order.addedAt
    ? new Date(order.addedAt).toLocaleDateString("en-GB")
    : "";

  const discountedTotal = order.products?.reduce(
    (sum, item) => sum + (item.totalDiscountedPrice || 0),
    0
  );

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Background Images */}
        <Image src={bgTop} style={styles.backgroundTop} />
        <Image src={bgBottom} style={styles.backgroundBottom} />

        {/* Header */}
        <Image src={Logo} style={styles.Logo} />

        {/* Customer Information */}
        <View style={styles.section}>
          {[
            ["অর্ডার নং", order.orderId],
            ["তারিখ", orderDate],
            ["গ্রাহক", order.name],
            ["মোবাইল", order.phone],
            ["ঠিকানা", order.address],
            ["পেমেন্ট পদ্ধতি", order.paymentMethod],
          ].map(([label, value], i) => (
            <View key={i} style={styles.labelRow}>
              <Text>{label}:</Text>
              <Text>{value}</Text>
            </View>
          ))}
        </View>

        {/* Products */}
        <View style={styles.section}>
          {order.products?.map((item, i) => (
            <View key={i} style={styles.productRow}>
              <View style={styles.productInfo}>
                <View style={styles.productDetails}>
                  <Text style={styles.productTitle}>{item.title}</Text>
                  <Text style={styles.productMeta}>সাইজ: {item.selectedSize}</Text>
                  <Text style={styles.productMeta}>কালার: {item.selectedColor}</Text>
                </View>
              </View>
              <Text style={styles.centerText}>আইটেম: {item.selectedQuantity}</Text>
              <Text style={styles.centerText}>মূল্য: {item.finalPricePerUnit} ৳</Text>
              <Text style={styles.centerText}>
                মোট মূল্য: {item.selectedQuantity * item.finalPricePerUnit} ৳
              </Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totals}>
          <View style={styles.totalRow}>
            <Text>মোট মূল্য:</Text>
            <Text>{order.totalPrice || 0} ৳</Text>
          </View>
          <View style={styles.totalRow}>
            <Text>ডিসকাউন্ট:</Text>
            <Text>{discountedTotal} ৳</Text>
          </View>
          <View style={styles.totalRow}>
            <Text>ডেলিভারি চার্জ:</Text>
            <Text>{order.deliveryCharge || 0} ৳</Text>
          </View>
          <View style={[styles.totalRow, styles.bold]}>
            <Text>সর্বমোট:</Text>
            <Text>{order.totalCost || 0} ৳</Text>
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          Uttara Sector No. 12, Beside Khalpar Mosque and Desco Vidyut Office,{"\n"}
          Opposite Chandalbhog Eight Floor Building, Dhaka-1230{"\n"}
          Call: +88 09639 66 22 66 / E-mail: freefeelbd@gmail.com{"\n"}
          www.freefeelbd.com
        </Text>
      </Page>
    </Document>
  );
};

export default OrderPdf;
