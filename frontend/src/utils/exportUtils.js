import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency } from './format';

/**
 * Utility to remove Vietnamese accents for PDF generation (default fonts don't support Unicode)
 */
const removeAccents = (str) => {
    if (!str) return '';
    return str.normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd').replace(/Đ/g, 'D');
};

/**
 * Utility to format current date for filenames (DD-MM-YYYY)
 */
const getFormattedDate = () => {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
};

/**
 * Export data to Excel (.xlsx)
 */
export const exportToExcel = (data) => {
    const { summary, products, customers, orders } = data;
    const wb = XLSX.utils.book_new();

    // 1. Summary Sheet
    const summaryRows = [
        ['BAO CAO CHI TIET HE THONG AGRICORAL'],
        ['Ngay tao:', new Date(summary.generateDate).toLocaleString('vi-VN')],
        [''],
        ['THONG SO CHUNG'],
        ['Tong san pham:', summary.totalProducts],
        ['Tong khach hang:', summary.totalCustomers],
        ['Tong don hang:', summary.totalOrders],
        ['Tong doanh thu (VND):', summary.totalRevenue]
    ];
    const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
    XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

    // 2. Products Sheet
    const productRows = products.map(p => ({
        'Ten San Pham': p.name,
        'SKU': p.sku,
        'Danh Muc': p.category,
        'Gia (VND)': p.price,
        'Ton Kho': p.stock,
        'Trang Thai': p.status,
        'Vung Trong': p.attributes?.region || 'N/A'
    }));
    const wsProducts = XLSX.utils.json_to_sheet(productRows);
    XLSX.utils.book_append_sheet(wb, wsProducts, 'Products');

    // 3. Customers Sheet
    const customerRows = customers.map(c => ({
        'Ho Ten': c.name,
        'Email': c.email,
        'SDT': c.phone,
        'Dia Chi': c.address,
        'Tong Don': c.totalOrders,
        'Tong Chi Tieu': c.totalSpend
    }));
    const wsCustomers = XLSX.utils.json_to_sheet(customerRows);
    XLSX.utils.book_append_sheet(wb, wsCustomers, 'Customers');

    // 4. Orders Sheet
    const orderRows = orders.map(o => ({
        'Ma Don': o.orderCode,
        'Khach Hang': o.customer.name,
        'SDT': o.customer.phone,
        'Ngay Dat': new Date(o.createdAt).toLocaleDateString('vi-VN'),
        'Tong Tien': o.totalAmount,
        'Trang Thai': o.status
    }));
    const wsOrders = XLSX.utils.json_to_sheet(orderRows);
    XLSX.utils.book_append_sheet(wb, wsOrders, 'Orders');

    XLSX.writeFile(wb, `baocao-${getFormattedDate()}.xlsx`);
};

/**
 * Export data to PDF (.pdf)
 */
export const exportToPDF = (data, preview = false) => {
    const { summary, orders } = data;
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.setTextColor(5, 150, 105);
    doc.text('BAO CAO AGRICORAL', 14, 22);

    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Ngay tao: ${new Date().toLocaleString('vi-VN')}`, 14, 32);

    doc.setFontSize(14);
    doc.setTextColor(51, 65, 85);
    doc.text('1. Tong quan', 14, 48);

    doc.setFontSize(10);
    doc.text(`- Tong san pham: ${summary.totalProducts}`, 20, 58);
    doc.text(`- Tong khach hang: ${summary.totalCustomers}`, 20, 65);
    doc.text(`- Tong don hang: ${summary.totalOrders}`, 20, 72);
    doc.text(`- Tong doanh thu: ${formatCurrency(summary.totalRevenue)}`, 20, 79);

    doc.setFontSize(14);
    doc.text('2. Don hang gan day', 14, 95);

    const tableColumn = ["Ma Don", "Khach Hang", "Ngay Dat", "Tong Tien", "Trang Thai"];
    const tableRows = orders.slice(0, 15).map(o => [
        o.orderCode,
        removeAccents(o.customer.name),
        new Date(o.createdAt).toLocaleDateString('vi-VN'),
        formatCurrency(o.totalAmount),
        removeAccents(o.status)
    ]);

    autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 100,
        theme: 'grid',
        headStyles: { fillColor: [5, 150, 105], fontSize: 10 },
        styles: { fontSize: 9, font: 'helvetica' }
    });

    if (preview) {
        return doc.output('bloburl');
    }

    doc.save(`baocao-${getFormattedDate()}.pdf`);
};
