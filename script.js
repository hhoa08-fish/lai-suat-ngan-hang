function tinhLai() {
            let tien = Number(document.getElementById("tien").value);
            let laiSuat = Number(document.getElementById("laiSuat").value);
            let soNam = Number(document.getElementById("soNam").value);

            let tienLai = tien * laiSuat / 100 * soNam;
            let tongTien = tien + tienLai;

            document.getElementById("ketQua").innerHTML =
                "Tiền lãi: " + tienLai + " triệu đồng<br>" +
                "Tổng tiền phải trả: " + tongTien + " triệu đồng";
}