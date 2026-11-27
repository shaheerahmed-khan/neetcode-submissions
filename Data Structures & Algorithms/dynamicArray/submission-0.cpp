class DynamicArray {

private:

int* arr;
int capacity;
int size;

public:

    DynamicArray(int capacity) {
        this->capacity = capacity;
        this->arr = new int[capacity];
        this->size = 0;
    }

    int get(int i) {
        if( i >= 0 && i < this->size)
            return this->arr[i];
    }

    void set(int i, int n) {
        if( i >= 0 && i < this->size){
            this->arr[i] = n;
        }
    }

    void pushback(int n) {

        if( size >= capacity)
            this->resize();

        int last = this->size;
        this->arr[last] = n;
        size++;
    }

    int popback() {

        if(this->size == 0)
            return 0;

        int end = this->arr[this->size-1];
        
        this->size--;

        return end;
    }

    void resize() {
        this->capacity *= 2;
        int* temp = new int[this->capacity];
        for(int i = 0; i < this->size; i++)
            temp[i] = this->arr[i];
        
        delete[] this->arr;

        this->arr = temp;
    }

    int getSize() {
        return this->size;
    }

    int getCapacity() {
        return this->capacity;
    }
};
