public class MaxHeap {
    int[] H = new int[100];
    int size = 0;

    public void enqueue(int newValue) {
        if (size == 100) {
            throw new IllegalStateException("Heap is full");
        }

        H[size] = newValue;
        size++;

        int i = size - 1;
        while (i > 0 && H[(i - 1) / 2] < H[i]) {
            int temp = H[(i - 1) / 2];
            H[(i - 1) / 2] = H[i];
            H[i] = temp;

            i = (i - 1) / 2;
        }
    }

    public int dequeue() {
        if (size == 0) {
            System.out.println("Heap is empty");
            return -1;
        }

        int remove = H[0];
        H[0] = H[size - 1];
        size--;

        int index = 0;
        while (true) {
            int left = (2 * index) + 1;
            int right = (2 * index) + 2;
            int largest = index;

            if (left < size && H[left] > H[largest]) {
                largest = left;
            }
            if (right < size && H[right] > H[largest]) {
                largest = right;
            }
            if (largest == index) {
                break;
            }

            int temp = H[index];
            H[index] = H[largest];
            H[largest] = temp;

            index = largest;
        }

        return remove;
    }
}
