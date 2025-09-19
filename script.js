        const themeToggle = document.getElementById('theme-toggle');
        const themeIcon = themeToggle.querySelector('i');

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        });
        function formatCurrency(number) {
            return new Intl.NumberFormat('id-ID').format(number);
        }
        function parseFormattedCurrency(formatted) {
            return parseInt(formatted.replace(/\./g, '')) || 0;
        }

        function formatInputWithDots(input) {
            const cursorPosition = input.selectionStart;
            
            let value = input.value.replace(/[^\d]/g, '');
        
            if (value.length > 0) {
                value = formatCurrency(parseInt(value));
            }
            
            input.value = value;
            
            const newLength = value.length;
            input.setSelectionRange(cursorPosition + (newLength - input.value.length), cursorPosition + (newLength - input.value.length));
        }

        function calculateTotals() {
            let grandTotal = 0;
            
            // Calculate each row total
            document.querySelectorAll('#items-table tbody tr').forEach((row, index) => {
                const quantity = parseFloat(row.querySelector('.quantity').value) || 0;
                const price = parseFormattedCurrency(row.querySelector('.price').value) || 0;
                const total = quantity * price;
                
                row.querySelector('.total').textContent = formatCurrency(total);
                row.querySelector('td:first-child').textContent = index + 1;
                
                grandTotal += total;
            });
            
            // Update grand total
            document.getElementById('grand-total').textContent = formatCurrency(grandTotal);
        }

        // Add event listeners to price inputs for formatting
        document.querySelectorAll('.price').forEach(input => {
            input.addEventListener('input', function() {
                formatInputWithDots(this);
                calculateTotals();
            });
        });

        // Add new item row
        document.getElementById('add-item').addEventListener('click', () => {
            const tbody = document.querySelector('#items-table tbody');
            const newRow = document.createElement('tr');
            
            newRow.innerHTML = `
                <td>${tbody.children.length + 1}</td>
                <td><input type="text" placeholder="Nama Barang"></td>
                <td><input type="number" class="quantity" value="1" min="1"></td>
                <td><input type="text" class="jenis" placeholder="Jenis"></td>
                <td><input type="text" class="price" value="0"></td>
                <td class="total">0</td>
                <td><button class="delete-btn"><i class="fas fa-trash"></i></button></td>
            `;
            
            tbody.appendChild(newRow);
            
            // Add event listeners to new inputs
            newRow.querySelector('.quantity').addEventListener('input', calculateTotals);
            newRow.querySelector('.price').addEventListener('input', function() {
                formatInputWithDots(this);
                calculateTotals();
            });
            
            // Add delete functionality
            newRow.querySelector('.delete-btn').addEventListener('click', () => {
                newRow.remove();
                calculateTotals();
            });

            // Format the new price input
            formatInputWithDots(newRow.querySelector('.price'));
        });

        // Add event listeners to existing inputs
        document.querySelectorAll('.quantity').forEach(input => {
            input.addEventListener('input', calculateTotals);
        });

        // Format existing price inputs
        document.querySelectorAll('.price').forEach(input => {
            formatInputWithDots(input);
        });

        // Add delete functionality to existing buttons
        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', function() {
                this.closest('tr').remove();
                calculateTotals();
            });
        });

        // Reset form
        document.getElementById('reset-btn').addEventListener('click', () => {
            if (confirm('Apakah Anda yakin ingin mengosongkan semua data?')) {
                document.querySelectorAll('#items-table tbody tr').forEach(row => {
                    row.remove();
                });
                
                // Add one empty row
                document.getElementById('add-item').click();
                
                // Reset form fields
                document.getElementById('tanggal').valueAsDate = new Date();
                document.getElementById('no-transaksi').value = '001';
                document.getElementById('nama-penerima').value = '';
                document.getElementById('no-hp').value = '';
                document.getElementById('alamat').value = '';
                
                calculateTotals();
            }
        });

        // Print receipt
        document.getElementById('print-btn').addEventListener('click', () => {
            // Update receipt with current data
            document.getElementById('receipt-tanggal').textContent = document.getElementById('tanggal').value.split('-').reverse().join('/');
            document.getElementById('receipt-no').textContent = document.getElementById('no-transaksi').value;
            document.getElementById('receipt-penerima').textContent = document.getElementById('nama-penerima').value;
            document.getElementById('receipt-hp').textContent = document.getElementById('no-hp').value;
            document.getElementById('receipt-alamat').textContent = document.getElementById('alamat').value;
            
            // Update receipt items
            const receiptItems = document.getElementById('receipt-items');
            receiptItems.innerHTML = '';
            
            document.querySelectorAll('#items-table tbody tr').forEach(row => {
                const itemRow = document.createElement('tr');
                itemRow.innerHTML = `
                    <td>${row.querySelector('td:first-child').textContent}</td>
                    <td>${row.querySelector('td:nth-child(2) input').value}</td>
                    <td>${row.querySelector('.quantity').value}</td>
                    <td>${row.querySelector('.jenis').value}</td>
                    <td>${row.querySelector('.price').value}</td>
                    <td>${row.querySelector('.total').textContent}</td>
                `;
                receiptItems.appendChild(itemRow);
            });
            
            // Update receipt total
            document.getElementById('receipt-grand-total').textContent = document.getElementById('grand-total').textContent;
            
            // Show receipt
            document.getElementById('receipt').style.display = 'flex';
            
            // Print after a short delay
            setTimeout(() => {
                window.print();
                // Sembunyikan struk setelah mencetak
                setTimeout(() => {
                    document.getElementById('receipt').style.display = 'none';
                }, 100);
            }, 500);
        });

        // Close receipt when clicking outside
        document.getElementById('receipt').addEventListener('click', (e) => {
            if (e.target === document.getElementById('receipt')) {
                document.getElementById('receipt').style.display = 'none';
            }
        });

        // Export to PDF
        document.getElementById('export-pdf').addEventListener('click', () => {
            alert('Fitur ekspor PDF masih dalam pengembangan.');
            document.getElementById('print-btn').click();
        });

        // Initialize with current date
        document.getElementById('tanggal').valueAsDate = new Date();

        // Calculate initial totals
        calculateTotals();

        // Export to PDF
document.getElementById('export-pdf').addEventListener('click', () => {
    // Update receipt with current data
    document.getElementById('receipt-tanggal').textContent = document.getElementById('tanggal').value.split('-').reverse().join('/');
    document.getElementById('receipt-no').textContent = document.getElementById('no-transaksi').value;
    document.getElementById('receipt-penerima').textContent = document.getElementById('nama-penerima').value;
    document.getElementById('receipt-hp').textContent = document.getElementById('no-hp').value;
    document.getElementById('receipt-alamat').textContent = document.getElementById('alamat').value;
    
    // Update receipt items
    const receiptItems = document.getElementById('receipt-items');
    receiptItems.innerHTML = '';
    
    document.querySelectorAll('#items-table tbody tr').forEach(row => {
        const itemRow = document.createElement('tr');
        itemRow.innerHTML = `
            <td>${row.querySelector('td:first-child').textContent}</td>
            <td>${row.querySelector('td:nth-child(2) input').value}</td>
            <td>${row.querySelector('.quantity').value}</td>
            <td>${row.querySelector('.jenis').value}</td>
            <td>${row.querySelector('.price').value}</td>
            <td>${row.querySelector('.total').textContent}</td>
        `;
        receiptItems.appendChild(itemRow);
    });
    
    // Update receipt total
    document.getElementById('receipt-grand-total').textContent = document.getElementById('grand-total').textContent;
    
    // Show receipt
    document.getElementById('receipt').style.display = 'flex';
    
    // Use html2canvas and jsPDF to generate PDF
    setTimeout(() => {
        const receiptElement = document.getElementById('receipt');
        
        html2canvas(receiptElement, {
            scale: 2, // Higher quality
            useCORS: true,
            logging: false
        }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jspdf.jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });
            
            const imgWidth = 190; // A4 width in mm
            const pageHeight = 280; // A4 height in mm
            const imgHeight = canvas.height * imgWidth / canvas.width;
            let heightLeft = imgHeight;
            let position = 10;
            
            pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
            
            // Add additional pages if needed
            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }
            
            // Save the PDF
            const fileName = `Struk_${document.getElementById('no-transaksi').value}_${new Date().getTime()}.pdf`;
            pdf.save(fileName);
            
            // Hide receipt after generating PDF
            document.getElementById('receipt').style.display = 'none';
        });
    }, 500);
});